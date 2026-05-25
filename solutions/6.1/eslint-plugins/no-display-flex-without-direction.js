'use strict';

/** @type {import('eslint').Rule.RuleModule} */
const rule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        "Require an explicit `flexDirection` when `display: 'flex'` is set, since React Native defaults to 'column' but the web (and react-strict-dom) defaults to 'row'.",
    },
    schema: [],
    messages: {
      missingFlexDirection:
        "`display: 'flex'` without an explicit `flexDirection` is a cross-platform bug: React Native defaults to 'column' while the web (and react-strict-dom) defaults to 'row'. Add `flexDirection: 'row'` or `flexDirection: 'column'` to make the layout deterministic.",
    },
  },
  create(context) {
    function getKeyName(prop) {
      if (prop.type !== 'Property') return null;
      if (!prop.computed && prop.key.type === 'Identifier') return prop.key.name;
      if (prop.key.type === 'Literal') return String(prop.key.value);
      return null;
    }

    function isStringLiteral(node, value) {
      return node && node.type === 'Literal' && node.value === value;
    }

    function checkStyleObject(node) {
      if (!node || node.type !== 'ObjectExpression') return;

      let displayNode = null;
      let hasFlexDirection = false;
      let hasSpread = false;

      for (const prop of node.properties) {
        if (prop.type === 'SpreadElement') {
          hasSpread = true;
          continue;
        }
        const keyName = getKeyName(prop);
        if (keyName === 'display' && isStringLiteral(prop.value, 'flex')) {
          displayNode = prop;
        } else if (keyName === 'flexDirection') {
          hasFlexDirection = true;
        }
      }

      if (displayNode && !hasFlexDirection && !hasSpread) {
        context.report({node: displayNode, messageId: 'missingFlexDirection'});
      }
    }

    function isTrackedCreateCall(callExpr) {
      const {callee} = callExpr;
      if (callee.type !== 'MemberExpression' || callee.computed) return false;
      if (callee.property.type !== 'Identifier' || callee.property.name !== 'create') return false;
      if (callee.object.type !== 'Identifier') return false;
      return callee.object.name === 'StyleSheet' || callee.object.name === 'css';
    }

    function checkCreateArg(callExpr) {
      const arg = callExpr.arguments[0];
      if (!arg || arg.type !== 'ObjectExpression') return;
      for (const prop of arg.properties) {
        if (prop.type === 'Property' && prop.value.type === 'ObjectExpression') {
          checkStyleObject(prop.value);
        }
      }
    }

    function checkJSXStyleExpression(expr) {
      if (!expr) return;
      if (expr.type === 'ObjectExpression') {
        checkStyleObject(expr);
      } else if (expr.type === 'ArrayExpression') {
        for (const el of expr.elements) {
          if (!el) continue;
          if (el.type === 'ObjectExpression') checkStyleObject(el);
          else if (el.type === 'LogicalExpression' && el.right.type === 'ObjectExpression') {
            checkStyleObject(el.right);
          } else if (el.type === 'ConditionalExpression') {
            checkStyleObject(el.consequent);
            checkStyleObject(el.alternate);
          }
        }
      } else if (expr.type === 'LogicalExpression' && expr.right.type === 'ObjectExpression') {
        checkStyleObject(expr.right);
      } else if (expr.type === 'ConditionalExpression') {
        checkStyleObject(expr.consequent);
        checkStyleObject(expr.alternate);
      }
    }

    return {
      CallExpression(node) {
        if (isTrackedCreateCall(node)) checkCreateArg(node);
      },
      JSXAttribute(node) {
        if (node.name.type !== 'JSXIdentifier' || node.name.name !== 'style') return;
        if (!node.value || node.value.type !== 'JSXExpressionContainer') return;
        checkJSXStyleExpression(node.value.expression);
      },
    };
  },
};

module.exports = {
  meta: {name: 'local-rn-style', version: '1.0.0'},
  rules: {
    'no-display-flex-without-direction': rule,
  },
};
