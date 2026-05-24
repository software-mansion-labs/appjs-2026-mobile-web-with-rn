# Section 5: Universal styling with react-strict-dom

[`react-strict-dom`](https://facebook.github.io/react-strict-dom/) lets you write web-standard JSX — `html.div`, `html.input`, `css.create` — that compiles to native views on iOS/Android and real DOM elements on web.

In this section we'll build the **Add Activity** screen using react-strict-dom (RSD) and discover a few rough edges along the way.

## Exercise 5.1: Scaffold the Add Activity modal screen

We'll start by creating the screen and rendering a heading with RSD primitives instead of React Native ones.

**TODOs**

1. Create `src/app/add-activity.tsx` and export a default `AddActivityScreen` component
   - Register it in `src/app/_layout.tsx` as a modal `Stack.Screen` with the title `'New activity'`
   - Edit `src/components/Menu.tsx` to navigate to that screen on `Add activity` button click
2. Add a screen description (e.g., `This screen allows you to add a new exercise!`)
   - Use `html.div`, `html.h1`, etc. from `react-strict-dom` and `css.create` for styles instead of React Native primitives
   - When styling, use CSS variables (react-strict-dom supports them!) defined in `src/config/vars.css.ts`
3. Tap the FAB on web and on mobile — the modal should slide up and show your heading on both platforms

## Exercise 5.2: External link with `html.a`

Next, add a subtitle with a link pointing users to some extra reading. This is the first place where RSD's web/native parity breaks down.

**TODOs**

1. Add a subtitle paragraph (e.g., `Not sure which activity to pick? Learn more about activity types`) with a link to the list of exercises (https://en.wikipedia.org/wiki/List_of_exercise_activities) using `html.a`
   - Try tapping this link in the app and see what happens. On native `html.a` compiles to a `<Text>` node and `href` is silently ignored
   - Fix: replace `href` with `onClick` + `Linking.openURL` from `react-native`
2. Notice that the link is unstyled on web. Define styles using `css.create` (e.g. `cursor`, `color`, and `textDecorationLine`)

## Exercise 5.3: Activity-type chips with `FlatList`

Now add a horizontal, scrollable row of chips (Run, Swim, Cycle, …) so the user can pick an activity type.

The data lives in `ACTIVITY_TYPES` at `src/libs/data/activityTypes.ts`, and two helpers are already in place:

- a stubbed cross-platform `FlatList` at `src/components/FlatList/` (web version uses `html.div`, native version wraps RN's `FlatList`),
- and an `ActivityTypeItem` at `src/components/activity/ActivityTypeItem.tsx` for rendering each chip.

**TODOs**

1. Render the chip row in your screen using `<FlatList>` with `ActivityTypeItem` as the item, fed from `ACTIVITY_TYPES`
2. Pass a `style` prop to `<FlatList>` with `display: 'flex'`, `backgroundColor`, `gap`, `padding`, and `borderRadius` for the chip row
   - On web everything works as expected. But on native — the `gap`, `padding`, and `borderRadius` from your RSD `style` are missing. RN's `FlatList` does not accept an RSD style object directly; the styles need to be translated first
3. Modify `src/components/FlatList/index.native.tsx` and use `compat.native` from `react-strict-dom` to translate the RSD `style` prop before passing it to RN's `FlatList` as `contentContainerStyle`
   > **Hint:** `compat.native` is a helper that converts RSD style objects into React Native-compatible style objects. See the [docs](https://facebook.github.io/react-strict-dom/api/other/compat/) for usage.

## Exercise 5.4: Activity name input with focus ring

Add a text input for the activity name and style its focus state. This exposes a known limitation of RSD on native.

**TODOs**

1. Add an `html.input` for the activity name and track its value in component state
2. Style the focus ring with `outlineColor`, `outlineWidth`, `outlineStyle`, `outlineOffset` and `'::placeholder'`
   - Run on **web** — the ring appears when the field is focused
   - Run on **native** — the ring is gone. `outline*` CSS properties are not supported in react-strict-dom on native; this is a known limitation

## Exercise 5.5: Save button

Finally, wire up a submit button that's only enabled once the form is complete.

**TODOs**

1. Add an `html.button` at the bottom with the label "Save activity"
   - Disable the button and visually dim it (reduce `opacity`) until both a name has been entered and an activity type selected
   - On press, call `router.back()` to dismiss the modal