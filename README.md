# appjs-2026-mobile-and-web-rn

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Generate native directories

   ```bash
   npm run prebuild
   ```

3. Run metro bundler

   ```bash
   npm start
   ```

4. Run the app

   ```bash
   npm run android
   npm run ios
   npm run web
   ```

**NOTE: if at any point you're stuck, check `/solutions` directory.**

## Section 1: Navigation basics

Throughout this and upcoming exercises we will be using `expo-router`. While it may be useful or sometimes even required to write more custom code using `react-navigation` directly, it takes much more time and work.

### Exercise 1.1: Basic screens setup

The initial screen that a user will land in our app is `/src/app/index.tsx`.

Let's add some more screens. We want to add a dynamic screen which will accept an id and point to a specific activity. Also, we want some static screens for the settings of the app.

**TODOs**

1. Add a screen with a route `/activity/:activityId` and make sure it's dynamic. To do that open the app in web version, and try changing the url with different activity ids - `/activity/act111` - you should see different content
   1. Hint: look at docs https://docs.expo.dev/router/basics/notation/#types-of-route-notation
2. Add a screen with a route `/settings` and then 2 sub-routes: `account` and `notifications`
3. Use existing components inside `/src/components` to render some basic content:
   - `SettingsCard` will provide a list of settings
   - `AccountCard` and `NotificationSettingsCard` can be used as content of these pages

Here's the route setup we expect:

1. `/` - Home screen - the activity list
   1. `/activity/:activityId` - single activity screen
2. `/settings` - main settings screen
   1. `/settings/account` - account settings
   2. `/settings/notifications` - notification settings

Now we have something resembling a more real-life app.
Next step is to add some basic navigation, so that we're able to look and navigate to new screens.

**TODOs**

1. Inside `<ActivityList />` component use [`Link`](https://docs.expo.dev/versions/latest/sdk/router/link/) from `expo-router` to navigate user to `/activity/:activityId` route. Whenever a user clicks on a list item, they should see a single activity screen.
   - On web, `Link` renders a real `<a href>` — users get right-click → "Open in new tab", hover URL preview, and proper accessibility for free.
   - On native, `Link` is a tappable `Pressable` under the hood, so behavior matches what you would have written by hand.
2. Modify `SettingsCard` so that the Profile and Notifications rows navigate to `/settings/account` and `/settings/notifications` using `Link`. The Units row can be left as-is.
3. On web, it is very easy to modify the current URL via the browser bar. What happens when someone tries to access a non-existing activity id?  
    We should ensure that if activity id is missing or incorrect, the app will still work and display a useful message to the user. You can use existing `NotFoundMessage` component to achieve that.  
   **Note** that non-existing item data is different from non-existing route.  
    To test this on mobile simulator or emulator you can use these commands:
   ```bash
   npx uri-scheme open mobileandwebworkshops2026://activity/act111 --ios
   npx uri-scheme open mobileandwebworkshops2026://activity/act111 --android
   ```

<details>
<summary>Hint — Link vs useRouter</summary>

`expo-router` gives you two complementary navigation primitives. Both make sense in different scenarios:

- [`<Link href="/x">`](https://docs.expo.dev/versions/latest/sdk/router/link/) - declarative. Best for lists, sidebars, and any "tap-to-go-somewhere" UI. It compiles to `<a href>` on web.
- [`useRouter()`](https://docs.expo.dev/router/basics/navigation/) - imperative. Use for `router.back()`, conditional/computed redirects, or navigation triggered by non-tap events (e.g. form-submit success). You will need this for later exercises.

</details>

### Exercise 1.2: Tab Navigation

Mobile apps usually have a tab navigator at the bottom of the screen with anywhere between 3 - 5 buttons there. Let's see how this might work in a cross-platform app.

Following the Expo docs, we'll put all tab routes inside a `(tabs)` and make sure all other screens still work. For some we will need to add more Stack navigators, to keep routes grouping.
You can consult the docs: https://docs.expo.dev/router/advanced/tabs/#get-started-with-javascript-tabs

**TODOs**

1. Create a `(tabs)` directory at `/src/app/(tabs)`, and add a `(tabs)/_layout.tsx` rendering a `<Tabs>` navigator with icons for `Home`, `You` and `Settings`.
   - You can use [expo-vector-icons](https://docs.expo.dev/guides/icons/) to get icons for the tabs.
   - Leave the root `src/app/_layout.tsx` as-is — `(tabs)` will be picked up as a child route of the root `Stack`.
2. Add a new screen `/src/app/(tabs)/you.tsx` — for now just render a placeholder `<Text>` saying "You" (we'll fill it in later).
3. Move the `settings` directory from `/src/app/settings` to `/src/app/(tabs)/settings`. Right now each settings screen is displayed as a separate tab — let's add a stack navigator inside the settings directory to display all the nested routes in a single tab.
   - Create another `_layout.tsx` file, this time in `/src/app/(tabs)/settings` directory and render a stack navigator
4. In a similar manner we need to group our "Home" screen (`/`) with `/activity/[activityId]` using another stack navigator, so that a single activity will be displayed under the Home tab.
   - Create a new directory `/src/app/(tabs)/(home)`
   - Create a new `_layout.tsx` file in `/src/app/(tabs)/(home)` directory and render a stack navigator
   - Move main `index.tsx` and the `activity` directory (created in 1.1) from `/src/app/` into `/src/app/(tabs)/(home)/`, then delete the originals. Expo-router will conflict if both `src/app/index.tsx` and `src/app/(tabs)/(home)/index.tsx` exist, since route groups are transparent and both resolve to `/`
5. On web, especially on large screens, bottom tab navigator is not a good fit. Let's change it to a sidebar displayed on the left side of the screen.
   - Edit `/src/components/SideBar.tsx` to display a sidebar with the same icons as the tab navigator. Use `Link` from `expo-router` for each sidebar item.
   - Display the `SideBar` component in `(tabs)/_layout.tsx` conditionally based on the screen size and platform (use `useWindowDimensions` and `Platform` from `react-native`)
   - You might need to modify `tabBar` and `screenOptions.sceneStyle` props to account for the sidebar width
   - _An alternative_ approach is to use `sceneStyle.tabBarPosition: "left"` to display the tab bar on the left side of the screen, but you have less control over the styling.

### Exercise 1.3: Split navigation

Lastly we'll tackle a common issue: mobile screens don't always translate well to web routes and layouts. More specifically, when using web browsers, we must account for a wide range of screen sizes - including wide desktop screens. Because of that there will be extra space on web that we should somehow utilize.

![](/workshop-assets/1.3-split-view.png)

One thing we can do is make our `ActivityList` display as a side panel on the `/activity/[activityId]` Screen.  
Like so:

<img src="/workshop-assets/1.3-split-desktop.png" alt="desktop split view" width="500"/>

**TODOs**

1. Modify Activity Screen to display a side panel (on the left) with list of activities:
   - Create a new component `<WithSidePanel>` that will encapsulate the logic of displaying split view
   - It should accept React `children` as a prop and then either render them unchanged or wrap them with side panel
   - You can use `useWindowDimensions` hook from `react-native` to check for the width of the screen
   - You can (optionally) also use the check `Platform.OS === "web"` to run code only for web
   - _Suggestion:_ you can combine these two checks (width + Platform) in a new custom hook (ex: `useIsWideWeb()`) as we will reuse this logic in the next step
   - On screens lower than 800px users should get the unchanged activity view, but when they're on wider screens - they should see a split view: activity view as main content and list of activities on the left
   - Use `<WithSidePanel>` inside `[activityId].tsx`
2. Modify `(tabs)/(home)/index.tsx` - there is no need for this view on web, since we always show `ActivityList` as a side panel:
   - Whenever a user enters `/` on web, we will redirect them to `/activity/[activityId]`
   - Use the same check that was used in previous point - `useWindowDimensions()` and/or `Platform.OS` to perform the redirect
   - The redirect can be done via `<Redirect />` component, or imperatively via `useRouter()`. We will have to get all activities data to grab a correct id of one of them (for example 1st one) and use it to create the redirect route

_Note:_ the proposed solution is just one of many, and other apps might want different approaches.

## Section 2: Different experiences for mobile and web

Some UX patterns feel native on one platform and out of place on another — a popover that works on the web becomes awkward on a phone screen. The `.native.tsx` / `.tsx` split lets us ship completely different implementations per platform behind a single import.

In this section we'll take the `FloatingActionButton` and give it two completely different shells:

- **On web**, tapping the FAB opens an inline **popover** anchored above it.
- **On mobile**, tapping it opens a native **bottom sheet**.

Both versions render the same `<Menu>` component — only the wrapper differs.

### Exercise 2.1: Mount the FAB at the root of the tabs tack

The `FloatingActionButton` component already exists at `src/components/FloatingActionButton/index.tsx`, but it isn't rendered anywhere yet.

**TODOs**

1. Render the FAB at the root layout, next to the Stack navigatior
2. Run the app on web and on mobile — the same popover shows up on both. On web the popover fits the layout, but on mobile users expect a bottom sheet, which feels more native.

### Exercise 2.2: Make the mobile experience platform-specific

A much better mobile experience would be to show a native bottom sheet instead of the inline popover, while keeping the web behavior untouched.

**TODOs**

1. Add an `/action-sheet` screen at the top level — it should render the same `<Menu>` the popover uses
2. Add a mobile-only implementation of the FAB so that web keeps the popover and mobile pushes to the new `/action-sheet` route
   - You'll likely need to reset metro for it to pick up the new implementation (`npm run start -- --reset-cache`)
3. Notice that clicking the FAB on mobile opens a completely new screen, not a bottom sheet. We need to register the screen as a native bottom sheet.
   - Register `/action-sheet` as a native bottom sheet screen next to `(tabs)` screen at the root stack navigator

<details>
<summary>Hint — splitting per platform</summary>

Metro loads `index.native.tsx` on iOS/Android and `index.tsx` on web when both exist next to each other. Use `useRouter` from `expo-router` for the navigation-driven mobile flow.

</details>

<details>
<summary>Hint — presenting as a sheet</summary>

The `Stack.Screen` for `action-sheet` accepts `presentation: 'formSheet'`, plus `sheetAllowedDetents`, `sheetCornerRadius`, and `headerShown` to shape the sheet.

</details>

### Exercise 2.3: Use a truly native tab bar on mobile

The `Tabs` component from `expo-router` renders a JS-driven tab bar — it works everywhere, but mobile users (may/could) expect a more native feeling. `expo-router` ships an `unstable-native-tabs` module that wraps the platform's native tab bar and lets us render a native tab bar inside React Native app.

We'll reuse the same `.native.tsx` / `.tsx` split we used for the FAB in 2.2.

**TODOs**

1. Add a mobile-only tab layout at `src/app/(tabs)/_layout.native.tsx` using `NativeTabs` from `expo-router/unstable-native-tabs` — web will continue to use the existing `_layout.tsx` with its sidebar logic untouched
2. Register a `NativeTabs.Trigger` for each of `(home)`, `settings`, and `you`. Give each one a `NativeTabs.Trigger.Label` and a `NativeTabs.Trigger.Icon`
   - Use the `sf` prop to set iOS SF Symbols (e.g. `house.fill`, `gearshape.fill`, `person.fill`)
   - Use the `md` prop to set Android Material icons (e.g. `home`, `settings`, `person`)
3. Style the tab bar to match the brand color used on web (`#FF5500`):
   - `tintColor` and `iconColor`/`labelStyle` control the selected vs. default colors
   - `rippleColor` and `indicatorColor` control the Android touch feedback and selection indicator

## Section 3: Expo DOM Components

There are cases when you may want to reuse existing web UI or leverage browser-only libraries in your Expo app. [Expo DOM Components](https://docs.expo.dev/guides/dom-components/) let you render web-based React components (written with standard HTML/CSS) inside a native Expo app — a component file marked with `"use dom"` at the top runs inside a sandboxed WebView and can be easily integrated with your native app. You can pass props to the component and receive callbacks from it, just like any other React component.

In this section we'll take a web-only chart component and wire it up to work on both web and native:

- **On web**, the chart renders directly as a React component.
- **On native**, the same component runs inside a WebView via the `"use dom"` directive.

We'll then pass data into it, receive back click events, and inspect the resulting WebView bundle.

**Note:** it's recommended to use regular React Native components for most of your app's UI, and only reach for DOM Components when you have a specific need to render web-based content or use browser-only libraries. Communication between the main app and the WebView is asynchronous, which may have performance implications.

### Exercise 3.1: Create a DOM Component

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

### Exercise 3.2: DOM Components Communication - props

The data inside `GraphChart` is currently hardcoded. To use this approach in a real-world app, you'd want to pass data from your main app down to the component — and just like any other React component, DOM Components accept props.

**TODOs**

1. Modify the `GraphChart` component to accept a `data` prop and use it to render the graph
2. In the `graph` screen, pass the data returned by `getStepsData` from `src/libs/data/dataRespository.ts` into `GraphChart`

### Exercise 3.3: DOM Components Communication - callbacks

In addition to passing data via props, you can receive callbacks from a DOM Component. This lets you handle events that occur inside the WebView and update the main app accordingly.

**TODOs**

1. Modify the `GraphChart` component to accept an `onBarClick` prop — a callback that fires when a bar in the graph is clicked
2. Replace the default click handler in `GraphChart` with the `onBarClick` callback, passing the data of the clicked bar as an argument
3. In the `graph` screen, implement `onBarClick` to store the clicked bar's data in a state variable and display it using a React Native component below the chart

### Exercise 3.4: Inspecting bundle size with Expo Atlas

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

## Section 4: Universal apps styling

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

Start with adding `SubscriptionTierCard` to `src/app/(tabs)/you.tsx` so you have a reference to compare your implementations to.
Notice that the card has three variants (Basic, Pro, Enterprise) with different colors, and an action button with hover and press states. On wider screens, the button changes position and size.

### Exercise 4.1: Tamagui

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

### Exercise 4.2: NativeWind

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

### Exercise 4.3: Unistyles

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

## Section 5: Cross-platform interfaces with react-strict-dom

[`react-strict-dom`](https://facebook.github.io/react-strict-dom/) lets you write web-standard JSX — `html.div`, `html.input`, `css.create` — that compiles to native views on iOS/Android and real DOM elements on web.

In this section we'll build the **Add Activity** screen using react-strict-dom (RSD) and discover a few rough edges along the way.

### Exercise 5.1: Scaffold the Add Activity modal screen

We'll start by creating the screen and rendering a heading with RSD primitives instead of React Native ones.

**TODOs**

1. Create `src/app/add-activity.tsx` and export a default `AddActivityScreen` component
   - Register it in `src/app/_layout.tsx` as a modal `Stack.Screen` with the title `'New activity'`
   - Edit `src/components/Menu.tsx` to navigate to that screen on `Add activity` button click
2. Add a screen description (e.g., `This screen allows you to add a new exercise!`)
   - Use `html.div`, `html.h1`, etc. from `react-strict-dom` and `css.create` for styles instead of React Native primitives
   - When styling, use CSS variables (react-strict-dom supports them!) defined in `src/config/vars.css.ts`
3. Tap the FAB on web and on mobile — the modal should slide up and show your heading on both platforms

### Exercise 5.2: External link with `html.a`

Next, add a subtitle with a link pointing users to some extra reading. This is the first place where RSD's web/native parity breaks down.

**TODOs**

1. Add a subtitle paragraph (e.g., `Not sure which activity to pick? Learn more about activity types`) with a link to the list of exercises (https://en.wikipedia.org/wiki/List_of_exercise_activities) using `html.a`
   - Try tapping this link in the app and see what happens. On native `html.a` compiles to a `<Text>` node and `href` is silently ignored
   - Fix: replace `href` with `onClick` + `Linking.openURL` from `react-native`
2. Notice that the link is unstyled on web. Define styles using `css.create` (e.g. `cursor`, `color`, and `textDecorationLine`)

### Exercise 5.3: Activity-type chips with `FlatList`

Now add a horizontal, scrollable row of chips (Run, Swim, Cycle, …) so the user can pick an activity type.

The data lives in `ACTIVITY_TYPES` at `src/libs/data/activityTypes.ts`, and two helpers are already in place:

- a stubbed cross-platform `FlatList` at `src/components/FlatList/` (web version uses `html.div`, native version wraps RN's `FlatList`),
- and an `ActivityTypeItem` at `src/components/activity/ActivityTypeItem.tsx` for rendering each chip.

**TODOs**

1. Render the chip row in your screen using `<FlatList>` with `ActivityTypeItem` as the item, fed from `ACTIVITY_TYPES`
2. Pass a `style` prop to `<FlatList>` with e.g. `display: 'flex'`, `backgroundColor`, `gap`, `padding`, and `borderRadius`
   - Try using web-specific units like `px` or `rem`
   - On web everything works as expected. But on native — some styles from your RSD `style` are missing. RN's `FlatList` does not accept an RSD style object directly; the styles (and units!) need to be translated first
3. Modify `src/components/FlatList/index.native.tsx` and use `compat.native` from `react-strict-dom` to translate the RSD `style` prop before passing it to RN's `FlatList` as `contentContainerStyle`
   > **Hint:** `compat.native` is a helper that converts RSD style objects into React Native-compatible style objects. See the [docs](https://facebook.github.io/react-strict-dom/api/other/compat/) for usage.

### Exercise 5.4: Activity name input with focus ring

Add a text input for the activity name and style its focus state. This exposes a known limitation of RSD on native.

**TODOs**

1. Add an `html.input` for the activity name and track its value in component state
2. Style the focus ring with `outlineColor`, `outlineWidth`, `outlineStyle`, `outlineOffset` and `'::placeholder'`
   - Run on **web** — the ring appears when the field is focused
   - Run on **native** — the ring is gone. `outline*` CSS properties are not supported in react-strict-dom on native; this is a known limitation

### Exercise 5.5: Save button

Finally, wire up a submit button that's only enabled once the form is complete.

**TODOs**

1. Add an `html.button` at the bottom with the label "Save activity"
   - Disable the button and visually dim it (reduce `opacity`) until both a name has been entered and an activity type selected
   - On press, call `router.back()` to dismiss the modal

## Section 6: Tooling

In 2026, AI is a great companion when it comes to spinning up small, project-specific tools that simplify day-to-day development and catch errors before they reach production.

### Exercise 6.1: AI-assisted ESLint plugin for `display: 'flex'`

In this section we'll build tool with the help of AI: a custom ESLint plugin that surfaces a subtle styling bug specific to React Native cross-platform projects.

In React Native, `flexDirection` defaults to `'column'`, while on the web (and in `react-strict-dom`) it defaults to `'row'`. Writing `display: 'flex'` without an explicit `flexDirection` is a common source of layout bugs that look correct on one platform and broken on the other. We'll use AI to scaffold a local ESLint plugin that warns whenever this pattern shows up in the codebase.

**TODOs**

1. Use your AI assistant of choice (Claude Code, Cursor, etc.) to scaffold a local ESLint plugin under `eslint-plugins/`. Prompt it to create a rule that:
   - Inspects style objects passed to JSX `style` props, `StyleSheet.create({...})` calls, and `css.create({...})` calls from `react-strict-dom`
   - Reports a warning whenever a style object contains `display: 'flex'` but does **not** also define `flexDirection`
   - Includes a short message explaining the cross-platform default mismatch so the fix is obvious to the developer
2. Wire the plugin into the project's ESLint configuration and add the rule at the `warn` level
3. Run `npm run lint` and confirm the rule fires on existing `display: 'flex'` usages that are missing an explicit `flexDirection`

### Exercise 6.2: AI-assisted react-navigation debugger overlay

Debugging navigation bugs usually means scattering `console.log(navigation.getState())` calls across route files, then removing them before committing. A dedicated devtools overlay removes that friction: it shows the active route, the full navigation stack, and current screen params in real-time, directly on top of the running app. Ready-made tools for this exist, but they require extra setup — a local component runs identically on iOS, Android, and web with no configuration.

This is a good task to hand off to an AI agent: the scope is tight, the output is a single component, and react-navigation exposes a stable API for reading state.

**TODOs**

1. Use your AI assistant of choice (Claude Code, Cursor, etc.) to scaffold a `NavigationDebugger` component at `src/components/NavigationDebugger.tsx`:
   - Ask the agent to look up the available hooks and types in `node_modules/expo-router` and `node_modules/@react-navigation/core` to understand the navigation state shape and the correct subscription API before writing any code
   - The component should accept a `navigationRef` prop (the return type of `useNavigationContainerRef`) and subscribe to state changes via `navigationRef.addListener('state', ...)`
   - It should render as a small FAB in a corner of the screen; tapping it opens a panel that shows the current pathname, active segments, and the full route tree with the active route highlighted
   - Add a second tab to the panel that shows the raw navigation state as formatted JSON — useful when the tree view isn't enough
   - The component should not block touches on the rest of the screen when the panel is closed
   - Wrap it in a `__DEV__` guard so it is compiled out of production builds

2. Mount `<NavigationDebugger />` in `src/app/_layout.tsx` as a sibling to `<Stack>`:
   - Call `useNavigationContainerRef()` at the top of the layout component and pass the ref to both the navigator and `<NavigationDebugger>` — this is the same ref expo-router uses internally, so state updates are immediate

3. Navigate between several screens and confirm the overlay updates correctly — check that the route tree updates on every push and pop, and that the JSON tab shows the nested state structure
