# Community, Privacy & Moderation

Oryven is **private by default**. Every user chooses independently whether to participate in the instance's community features.

## Per-Section Privacy Controls & Avatars

Open **Settings → Privacy** to configure visibility per profile section:

- **Profile visibility**: Keep your profile completely private, visible to instance members, or visible to approved followers (`requireFollowApproval` for protected profiles).
- **Section-level controls**: Independently control who can see your **Library**, **Watch History / Activity**, **Reviews**, **Statistics**, and **Collections**.
- **Public Profile (`/u/:username`)**: Only sections allowed by your privacy settings are displayed to other viewers, with clickable **Followers**, **Following**, and **Friends** lists when permitted.
- **Custom Avatars**: Upload a custom profile image in **Settings → Profile** using the live circular pan/zoom crop dialog (or provide an external avatar URL when no uploaded image is active).

## Following, Friends, Blocking & Muting

From **Community** or any member's profile:

- **Follow**: Follow instance members to see their public reviews and activity in the **Following** feed (honoring follow approval on protected profiles).
- **Friends**: Send, accept, or remove reciprocal friend requests.
- **Mute**: Hide a member's posts or activity from your feed without notifying them (enforced via RLS on `user_mutes`).
- **Block**: Strict reciprocal block preventing either user from viewing each other's profile, commenting on reviews, or interacting with content. Blocked users are filtered out server-side.

## Reviews, Collections & Social Notifications

- **Reviews**: Write, edit, or delete reviews on movies and TV shows with optional ratings and spoiler toggles. Members can leave comments and bounded reactions (`like`, `love`, `laugh`, `wow`, `fire`) with live feed counts, and authors receive real-time in-app notifications for new comments and reactions.
- **Collections & Visibility**: Set each collection's visibility (`private`, `friends`, or `community` / public) and invite other instance members as **Viewers** (read-only) or **Editors** (can add, remove, and reorder titles). Access is enforced server-side with explicit membership checks.

## Moderation & Self-Service Appeals

Instance administrators and moderators have a dedicated **Admin → Moderation** workspace:

- Users can report abusive reviews, comments, or profiles (e.g. spam, harassment, spoilers).
- Moderators can review open reports, hide or remove offending content, or issue account actions, with every decision recorded in the Audit Log.
- Only the affected user involved in a moderation action can view the action and submit a **self-service appeal** — third parties cannot appeal actions on someone else's behalf.
