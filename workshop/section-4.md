# Section 4: Universal apps styling

Plain `StyleSheet` works everywhere, but once app grows - design tokens, dark mode, responsive breakpoints, hover/press states - it starts complicating.
This is especially true when you want to share the same codebase between mobile and web, since the styling needs of each platform can differ significantly.
Fortunately, ecosystem comes with a variety of styling libraries that help manage these complexities in different ways.

In this section we'll re-implement the same component - `SubscriptionTierCard` - in three different libraries so you can compare them side by side.
Each of these libraries offers a slightly different API and approach to styling. Based on [State of React Native 2025](https://results.2025.stateofreactnative.com/en-US/styling/) survey, they are also very popular in the ecosystem.

- **Tamagui** - a styled-components-style API with first-class variants, breakpoint props, and a compiler that flattens styles at build time.
- **NativeWind** - Tailwind utility classes for React Native, including dark-mode and breakpoint modifiers.
- **Unistyles** - `StyleSheet.create` with themes, variants, breakpoints, based on `ShadowTree` updates.

The reference component lives at `src/components/SubscriptionTierCard.tsx` and uses plain `StyleSheet`.
Design tokens are configured for each library (colors, spacing, radius) and should be used instead of raw values.
Main goal of this exercise is to re-implement the same visuals and interactions using each library's recommended patterns, so you can compare the developer experience and APIs.
You can find how `SubscriptionTierCard` is used in `src/app/you.tsx` - make sure to keep the same API (`SubscriptionTierCardProps`) for all three implementations so they are interchangeable.

## Exercise 4.1: Tamagui

**TODOs**

1. Create a new file `src/components/SubscriptionTierCardTamagui.tsx` and re-implement the card using `@tamagui/core`. Keep in mind that we use Tamagui only as a styling library, in our setup there is no option to use Tamagui's built-in primitives like `Button`.
2. Build the card using [styled API](https://tamagui.dev/docs/core/styled) - no inline `StyleSheet`.
3. Style different card tiers via [variants](https://tamagui.dev/docs/core/variants).
4. Prefer tokens to raw values. Design tokens are already configured in `src/config/tamagui.ts`.
5. Notice that the action button has a press state on all platforms and a hover state on web.
6. Use the breakpoint to conditionally change the action button's position and size. By default, it should be full-width and aligned to the left edge of the card, but on ≥640px it should be fixed width and aligned to the right edge.
7. Add a newly created `SubscriptionTierCardTamagui` to `src/app/(tabs)/you.tsx` and verify that it looks and behaves the same as the reference.

<details>
<summary>Hint — hover and press states</summary>

Tamagui's `styled()` accepts `hoverStyle` and `pressStyle` directly in the style object — no separate `Pressable` wiring needed.
`pressStyle` works on both web and native; `hoverStyle` is web-only and Tamagui handles the native no-op for you, so a single declaration covers both platform
Docs: https://tamagui.dev/docs/core/styled

</details>

<details>
<summary>Hint — breakpoints</summary>

Breakpoint styles live **inside** the `styled()` definition as keys like `$sm`, `$md`, `$lg`. Each one is a **min-width** rule — `$sm` means "≥640px and up" — so styles cascade upward from the base declaration.

</details>

## Exercise 4.2: NativeWind

**TODOs**

1. Create a new file `src/components/SubscriptionTierCardNativeWind.tsx` and re-implement the card using NativeWind v5.
2. Style the card via `className` strings on stock React Native components — no `StyleSheet` or inline styles.
3. For different tier variants, use a `Record<Tier, string>` lookup with full class strings for each tier.
4. Use the configured design tokens from the `@theme {}` block in `global.css` for colors, spacing, and radius.
5. Notice that the action button has a press state on all platforms and a hover state on web.
6. Use the breakpoint to conditionally change the action button's position and size. By default, it should be full-width and aligned to the left edge of the card, but on ≥640px it should be fixed width and aligned to the right edge.
7. Add a newly created `SubscriptionTierCardNativeWind` to `src/app/(tabs)/you.tsx` and verify that it looks and behaves the same as the reference.

<details>
<summary>Hint — hover and press states</summary>

NativeWind exposes pseudo-class behavior via class-name modifiers — prefix any utility with `hover:`, `active:`, `focus:`, etc. and the styles apply only in that state. No `Pressable` props, no inline style callbacks.
`active:` works on both web and native (it maps to RN's pressed state); `hover:` is web-only and the native build silently drops it, so a single `className` covers both platforms.
Docs: https://www.nativewind.dev/docs/core-concepts/states

</details>

<details>
<summary>Hint — breakpoints</summary>

Breakpoints are utility-class modifiers — prefix any class with `sm:`, `md:`, `lg:` and it only applies at that screen size and up. Each modifier is a **min-width** rule.

</details>

## Exercise 4.3: Unistyles

**TODOs**

1. Create a new file `src/components/SubscriptionTierCardUnistyles.tsx` and re-implement the card using `react-native-unistyles` v3.
2. Use `StyleSheet.create` from `react-native-unistyles` to define your styles — no inline styles or `StyleSheet` from `react-native`.
3. For different tier variants, use the [variants API](https://www.unistyl.es/v3/references/variants/).
4. Prefer tokens to raw values. Design tokens are already configured in `src/config/unistyles.ts` and passed as the `theme` parameter to your stylesheet function.
5. Notice that the action button has a press state on all platforms and a hover state on web.
6. Use the breakpoint to conditionally change the action button's position and size. By default, it should be full-width and aligned to the left edge of the card, but on ≥640px it should be fixed width and aligned to the right edge.
7. Add a newly created `SubscriptionTierCardUnistyles` to `src/app/(tabs)/you.tsx` and verify that it looks and behaves the same as the reference.

<details>
<summary>Hint — variants</summary>

Unistyles declares variants **inside** a style object via the `variants` key, but selection happens at render time — call `styles.useVariants({ tier })` in the component body and Unistyles applies the matching branch to every style that defines that variant.
Docs: https://www.unistyl.es/v3/references/variants/

</details>

<details>
<summary>Hint — hover and press states</summary>

Unistyles exposes web-only pseudo-states through a nested `_web` block (e.g. `_hover`). Native press feedback isn't supported in the stylesheet — keep using `Pressable`'s `({pressed}) => …` callback for that.
Docs: https://www.unistyl.es/v3/references/web-only/

</details>

<details>
<summary>Hint — breakpoints</summary>

Breakpoints are declared **per property** as an object keyed by breakpoint name. Each entry is a **min-width** rule.
Docs: https://www.unistyl.es/v3/references/breakpoints/

</details>