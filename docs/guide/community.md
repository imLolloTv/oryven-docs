# Community, Privacy & Moderation

Oryven is **private by default**. Every user chooses independently whether to participate in the instance's community features.

## Per-Section Privacy Controls

Open **Settings → Privacy** to configure visibility per profile section:

- **Profile visibility**: Keep your profile completely private, visible to instance members, or visible to approved followers.
- **Section-level controls**: Independently control who can see your **Library**, **Watch History / Activity**, **Statistics**, and **Collections**.
- **Public Profile (`/u/:username`)**: Only sections allowed by your privacy settings are displayed to other viewers.

## Following, Blocking & Muting

From **Community** or any member's profile:

- **Follow**: Follow instance members to see their public reviews and activity feed.
- **Mute**: Hide a member's posts or activity from your feed without notifying them (enforced via RLS on `user_mutes`).
- **Block**: Prevent a member from viewing your profile, commenting on your reviews, or interacting with your content. Blocked users are filtered out of comments and reactions server-side.

## Reviews & Collaborative Collections

- **Reviews**: Write reviews on movies and TV shows with optional spoiler flags; other members can react or comment when permitted by your privacy and block settings.
- **Collaborative Collections**: In **Collections**, invite other instance members as **Viewers** (read-only) or **Editors** (can add, remove, and reorder titles). Access is enforced server-side with explicit membership checks.

## Moderation & Appeals

Instance administrators and moderators have a dedicated **Admin → Moderation** workspace:

- Users can report abusive reviews, comments, or profiles (e.g. spam, harassment, spoilers).
- Moderators can review open reports, hide or remove offending content, or issue account actions, with every decision recorded in the Audit Log.
- Only the affected user involved in a moderation action can submit an **appeal** — third parties cannot appeal actions on someone else's behalf.
