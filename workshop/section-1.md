# Section 1: Navigation basics

Throughout this and upcoming exercises we will be using `expo-router`. While it may be useful or sometimes even required to write more custom code using `react-navigation` directly it takes much more time and work.

## Exercise 1.1: Basic screens setup

The initial Screen that a user will land in our app is `/src/app/index.tsx`.

Let's add some more screens. We want to add a dynamic screen which will accept an id and point to a specific activity. Also, we want some static screens for the Settings of the app.

**TODOs**

1. Add a screen with a route `/activity/:activityId` and make sure it's dynamic. To do that open the app in web version, and try changing the url with different activity ids - `/activity/act111` - you should see different content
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

## Exercise 1.2: Tab Navigation

Mobile apps usually have a tab navigator at the bottom of the screen with anywhere between 3 - 5 buttons there. Let's see how this might work in a cross-platform app.

**TODOs**

1. Add a new screen `/src/app/you.tsx` — for now just render a placeholder `<Text>` saying "You" (we'll fill it in later)
2. In the root layout, change the stack to a tab navigator with icons for `Home`, `You` and `Settings`.
   - You can use [expo-vector-icons](https://docs.expo.dev/guides/icons/) to get icons for the tabs.
3. Settings tab has nested routes, right now each screen is displayed as a separate tab. Let's add a stack navigator inside settings directory to display all the nested routes in a single tab.
   - Create a new `_layout.tsx` file in `/src/app/settings` directory and render a stack navigator
4. In a similar manner we need to group our "Home" screen `/` with `/activity/[activityId]` using another stack navigator, so that a single activity will be displayed under Home tab
   - Create a new directory called `(home)` using the expo-router [route group syntax](https://docs.expo.dev/router/basics/notation/#parentheses)
   - Create a new `_layout.tsx` file in `/(home)` directory and render a stack navigator
   - Move `index.tsx` and the `activity` directory (both created in 1.1) inside `(home)`, then delete the originals from `src/app/` - expo-router will conflict if both `src/app/index.tsx` and `src/app/(home)/index.tsx` exist, since route groups are transparent and both resolve to `/`
5. On web, especially on large screens, bottom tab navigator is not a good fit. Let's change it to a sidebar displayed on the left side of the screen.
   - Edit `/src/components/SideBar.tsx` to display a sidebar with the same icons as the tab navigator. Use `Link` from `expo-router` for each sidebar item.
   - Display the `SideBar` component in the root layout conditionally based on the screen size and platform (use `useWindowDimensions` and `Platform` from `react-native`)
   - You might need to modify `tabBar` and `screenOptions.sceneStyle` props to account for the sidebar width
   - _An alternative_ approach is to use `sceneStyle.tabBarPosition: "left"` to display the tab bar on the left side of the screen, but you have less control over the styling.

## Exercise 1.3: Split navigation

Lastly we'll tackle a common issue: mobile screens don't always translate well to web routes and layouts. More specifically, when using web browsers, we must account for a wide range of screen sizes - including wide desktop screens. Because of that there will be extra space on web that we should somehow utilize.

![](./assets/1.3-split-view.png)

One thing we can do is make our `ActivityList` display as a side panel on the `/activity/[activityId]` Screen.  
Like so:

<img src="./assets/1.3-split-desktop.png" alt="desktop split view" width="500"/>

**TODOs**

1. Modify Activity Screen to display a side panel (on the left) with list of activities:
   - Create a new component `<WithSidePanel>` that will encapsulate the logic of displaying split view
   - It should accept React `children` as a prop and then either render them unchanged or wrap them with side panel
   - You can use `useWindowDimensions` hook from `react-native` to check for the width of the screen
   - You can (optionally) also use the check `Platform.OS === "web"` to run code only for web
   - _Suggestion:_ you can combine these two checks (width + Platform) in a new custom hook (ex: `useIsWideWeb()`) as we will reuse this logic in the next step
   - On screens lower than 800px users should get the unchanged activity view, but when they're on wider screens - they should see a split view: activity view as main content and list of activities on the left
   - Use `<WithSidePanel>` inside `[activityId].tsx`
2. Modify `(home)/index.tsx` - there is no need for this view on web, since we always show `ActivityList` as a side panel:
   - Whenever a user enters `/` on web, we will redirect them to `/activity/[activityId]`
   - Use the same check that was used in previous point - `useWindowDimensions()` and/or `Platform.OS` to perform the redirect
   - The redirect can be done via `<Redirect />` component, or imperatively via `useRouter()`. We will have to get all activities data to grab a correct id of one of them (for example 1st one) and use it to create the redirect route

_Note:_ the proposed solution is just one of many, and other apps might want different approaches.