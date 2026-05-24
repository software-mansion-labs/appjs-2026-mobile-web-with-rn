# Section 3: Expo DOM Components

There are cases when you may want to reuse existing web UI or leverage browser-only libraries in your Expo app. [Expo DOM Components](https://docs.expo.dev/guides/dom-components/) let you render web-based React components (written with standard HTML/CSS) inside a native Expo app — a component file marked with `"use dom"` at the top runs inside a sandboxed WebView and can be easily integrated with your native app. You can pass props to the component and receive callbacks from it, just like any other React component.

In this section we'll take a web-only chart component and wire it up to work on both web and native:

- **On web**, the chart renders directly as a React component.
- **On native**, the same component runs inside a WebView via the `"use dom"` directive.

We'll then pass data into it, receive back click events, and inspect the resulting WebView bundle.

**Note:** it's recommended to use regular React Native components for most of your app's UI, and only reach for DOM Components when you have a specific need to render web-based content or use browser-only libraries. Communication between the main app and the WebView is asynchronous, which may have performance implications.

## Exercise 3.1: Create a DOM Component

Inside the `/components` directory you'll find a `GraphChart` component that renders a simple graph using the popular web library [recharts](https://recharts.github.io). It works on web out of the box, but `recharts` relies on browser APIs that are not available in React Native — so on native you'll see an error screen until we mark it as a DOM Component.

**TODOs**

1. Create a new screen `/src/app/(tabs)/graph.tsx` and render the `GraphChart` component there
2. Register the new screen in the `SideBar` component and in the tab navigator layout
3. Run the app on web (works) and on native (error) to observe the difference
4. Add the `"use dom"` directive at the top of the `GraphChart` component file so it renders inside a WebView on native:
   ```js
   'use dom';
   ```
5. Reload the app — the graph should now render correctly on both web and native

<details>
<summary>Hint — sizing the WebView</summary>

If after reloading the app does not crash but the graph is not displayed, you may need to wrap it in an additional `<View>` with fixed width and height — WebView needs explicit dimensions to render its content.

</details>

## Exercise 3.2: DOM Components Communication - props

The data inside `GraphChart` is currently hardcoded. To use this approach in a real-world app, you'd want to pass data from your main app down to the component — and just like any other React component, DOM Components accept props.

**TODOs**

1. Modify the `GraphChart` component to accept a `data` prop and use it to render the graph
2. In the `graph` screen, pass the data returned by `getStepsData` from `src/libs/data/dataRespository.ts` into `GraphChart`

## Exercise 3.3: DOM Components Communication - callbacks

In addition to passing data via props, you can receive callbacks from a DOM Component. This lets you handle events that occur inside the WebView and update the main app accordingly.

**TODOs**

1. Modify the `GraphChart` component to accept an `onBarClick` prop — a callback that fires when a bar in the graph is clicked
2. Replace the default click handler in `GraphChart` with the `onBarClick` callback, passing the data of the clicked bar as an argument
3. In the `graph` screen, implement `onBarClick` to store the clicked bar's data in a state variable and display it using a React Native component below the chart

## Exercise 3.4: Inspecting bundle size with Expo Atlas

Every file imported inside a `"use dom"` component ends up in the WebView bundle — a separate JavaScript bundle from your main native app. You have to be careful about what you import in your DOM components, as it can significantly impact bundle size and performance.

To visualize this, we'll use [Expo Atlas](https://docs.expo.dev/guides/analyzing-bundles) to inspect what actually ends up in the `GraphChart` bundle.

**TODOs**

1. Create an app export for all platforms:
   ```bash
   EXPO_ATLAS=true npx expo export
   ```
2. Open the generated files in Expo Atlas:
   ```bash
   npx expo-atlas .expo/atlas.jsonl
   ```
3. In the top-right corner of the opened web page, select the `GraphChart` DOM component bundle
4. Look at the bundle size — does the ratio between the DOM component and the main native bundle seem correct for a single chart component?
5. Inspect the individual modules included in the DOM component bundle — are there any unexpected libraries that shouldn't be there?
6. If you confirmed there is an issue, find what's causing it and fix it

<details>
<summary>Hint — what gets pulled in</summary>

Take a close look at the `import` statements at the top of `GraphChart.tsx`. Keep in mind tree-shaking in React Native is not as effective as in web bundlers.

</details>