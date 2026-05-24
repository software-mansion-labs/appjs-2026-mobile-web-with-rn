# Section 2: Different experiences for mobile and web

Some UX patterns feel native on one platform and out of place on another — a popover that works on the web becomes awkward on a phone screen. The `.native.tsx` / `.tsx` split lets us ship completely different implementations per platform behind a single import.

In this section we'll take the `FloatingActionButton` and give it two completely different shells:

- **On web**, tapping the FAB opens an inline **popover** anchored above it.
- **On mobile**, tapping it opens a native **bottom sheet**.

Both versions render the same `<Menu>` component — only the wrapper differs.

## Exercise 2.1: Mount the FAB at the root of the tabs tack

The `FloatingActionButton` component already exists at `src/components/FloatingActionButton/index.tsx`, but it isn't rendered anywhere yet.

**TODOs**

1. Render the FAB at the `RootLayout`
2. Run the app on web and on mobile — the same popover shows up on both. On web the popover fits the layout, but on mobile users expect a bottom sheet, which feels more native.

## Exercise 2.2: Make the mobile experience platform-specific

A much better mobile experience would be to show a native bottom sheet instead of the inline popover, while keeping the web behavior untouched.

**TODOs**

1. Add an `/action-sheet` screen at the top level — it should render the same `<Menu>` the popover uses
2. Add a mobile-only implementation of the FAB so that web keeps the popover and mobile pushes to the new `/action-sheet` route
3. Notice that clicking the FAB on mobile opens a completely new screen, not a bottom sheet. We need to register the screen as a native bottom sheet.
   - To make it appear above the TabBar, move the entire `src/app` content (skip the newly added `action-sheet.tsx`) into a tabs directory (`src/app/(tabs)`)
   - Create a new `src/app/_layout.tsx` rendering a stack navigator with tabs
   - Register `/action-sheet` as a native bottom sheet screen

<details>
<summary>Hint — splitting per platform</summary>

Metro loads `index.native.tsx` on iOS/Android and `index.tsx` on web when both exist next to each other. Use `useRouter` from `expo-router` for the navigation-driven mobile flow.

</details>

<details>
<summary>Hint — presenting as a sheet</summary>

The `Stack.Screen` for `action-sheet` accepts `presentation: 'formSheet'`, plus `sheetAllowedDetents`, `sheetCornerRadius`, and `headerShown` to shape the sheet.

</details>

## Exercise 2.3: Use a truly native tab bar on mobile

The `Tabs` component from `expo-router` renders a JS-driven tab bar — it works everywhere, but mobile users (may|could) expect a more native feeling. `expo-router` ships an `unstable-native-tabs` module that wraps the platform's native tab bar and lets us render a native tab bar inside React Native app.

We'll reuse the same `.native.tsx` / `.tsx` split we used for the FAB in 2.2.

**TODOs**

1. Add a mobile-only tab layout at `src/app/(tabs)/_layout.native.tsx` using `NativeTabs` from `expo-router/unstable-native-tabs` — web will continue to use the existing `_layout.tsx` with its sidebar logic untouched
2. Register a `NativeTabs.Trigger` for each of `(home)`, `settings`, and `you`. Give each one a `NativeTabs.Trigger.Label` and a `NativeTabs.Trigger.Icon`
   - Use the `sf` prop to set iOS SF Symbols (e.g. `house.fill`, `gearshape.fill`, `person.fill`)
   - Use the `md` prop to set Android Material icons (e.g. `home`, `settings`, `person`)
3. Style the tab bar to match the brand color used on web (`#FF5500`):
   - `tintColor` and `iconColor`/`labelStyle` control the selected vs. default colors
   - `rippleColor` and `indicatorColor` control the Android touch feedback and selection indicator