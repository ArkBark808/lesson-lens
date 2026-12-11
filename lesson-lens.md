# Lesson Lens

A step-by-step guide for connecting your Hermes agent. Hermes is the AI agent service we set up for you.

---

## Section: Connect Hermes to Telegram

> **90-day re-check:** Telegram changes its screens often. Every step below has a "Last verified" date. If any date is more than 90 days old, the steps must be checked again on a real Mac before this guide is sent to a client.
> Next re-check due: [date to fill in: last verified date + 90 days]

### Before you start

- **The app:** this guide uses the **Telegram** app for Mac (the one from the Mac App Store, blue circle icon with a white paper plane). [VERIFY: confirm this is the app the screenshots and button names were checked in, not the separate "Telegram Desktop" app, whose menus differ.]
- **Your account:** you must be signed in to your own Telegram account in that app.
- **Time needed:** about 15 minutes.
- **One step at a time.** Finish each step and check "What you should see" before you move to the next one.
- **Stuck?** Every step ends with the same rule: if you don't see what the step describes, take a screenshot (press Command + Shift + 4, then drag over the Telegram window; the picture saves to your Desktop) and send it to us. Do not guess.

**Words used in this guide**

- **Bot:** a Telegram account run by software instead of a person. Your Hermes agent talks to you through a bot.
- **BotFather:** Telegram's own official bot for creating and managing bots. Its handle is @BotFather and it has a blue check mark next to its name.
- **Handle:** the name that starts with @, like @BotFather. Every handle is unique. A bot's handle always ends in "bot".
- **Token:** a long secret code that lets Hermes control your bot. Anyone who has it controls your bot. Treat it like a password.
- **Group:** a chat with more than two members.
- **Topics:** a group setting that splits one group into separate threads, each with its own name.
- **Administrator (admin):** a group member with extra powers, such as reading every message and managing topics.

---

### Step 1. Create your bot with BotFather and copy the token

**App:** Telegram for Mac

**Click path:**
1. Click the **Search** box at the top of the chat list on the left.
2. Type `BotFather`.
3. Click the result named **BotFather** that has a blue check mark and the handle **@BotFather**.
4. Click **Start** at the bottom of the chat. If you have used BotFather before, there is no Start button; just type in the message box.
5. In the message box, type the text below and press Return:

```
/newbot
```

6. BotFather asks for a **name**. This is the display name people see, for example "Acme Hermes". Type it and press Return.
7. BotFather asks for a **username**. This becomes the bot's handle. It must be unique and must end in `bot`, for example `acme_hermes_bot`. Type it and press Return.
8. BotFather replies with a message that contains your **token**. It is one long line of numbers and letters with a colon in the middle.
9. Click the token once. Telegram copies it and shows a short "Copied" notice. [VERIFY: clicking the token copies it on Mac] If nothing happens, select the token text only (first character to last) and press Command + C.
10. Send the token to us using [FILL IN: the private way you want buyers to hand over the token, for example a password-manager share or a secure form].

**What you should see:** a BotFather message that says your bot was created, with a link to your bot (t.me/your_bot_username) and the token. Write down your bot's handle; you will need it in Steps 3, 4 and 8.

**Watch out:**
- **Keep the token private.** Never paste it into any Telegram chat, group or topic, never paste it into an email thread with other people, and never post it in a screenshot. If it leaks, tell us right away so we can replace it.
- If BotFather says the username is taken, try another one that still ends in `bot`.
- There are fake "BotFather" accounts. Use only the one with the blue check mark and the exact handle @BotFather.

**If you don't see this:** send us a screenshot. Hide the token in the screenshot first.

_Last verified: [date to fill in]_

---

### Step 2. Start a chat with your bot

**App:** Telegram for Mac

**Click path:**
1. In the BotFather message from Step 1, click the link to your bot (it looks like t.me/your_bot_username).
2. Your bot's chat opens.
3. Click **Start** at the bottom of the chat. This sends the command below for you. If there is no Start button, type it in the message box and press Return:

```
/start
```

**What you should see:** your bot's chat, with `/start` shown as your sent message. It is fine if the bot does not answer yet. It only answers once we have switched Hermes on with your token.

**Watch out:** make sure the chat title at the top shows **your** bot's name, not BotFather.

**If you don't see this:** send us a screenshot.

_Last verified: [date to fill in]_

---

### Step 3. Create a new group and add your bot

**App:** Telegram for Mac

**Click path:**
1. Click the **New Message** button (the pencil-and-square icon) at the top of the chat list. [VERIFY: icon and its location]
2. Click **New Group**. [VERIFY: button name]
3. In the search box, type your bot's **full handle** from Step 1, including the `@` and ending in `bot`, for example `@acme_hermes_bot`.
4. Click your bot in the results so it appears as a small chip (a rounded label) at the top of the box.
5. Click **Next**. [VERIFY: button name]
6. Type a group name, for example "Acme Hermes".
7. Click **Create**. [VERIFY: button name]

**What you should see:** a new group chat with the name you chose, and a message saying the group was created with you and your bot as members.

**Watch out:**
- **Check the handle, not the name.** Searching only the bot's display name can show a stranger's account with the same name. The real bot is the one whose handle matches exactly and ends in "bot". If the chip shows a different handle, remove it and search the full handle again.

**If you don't see this:** send us a screenshot of the member list before you click Create.

_Last verified: [date to fill in]_

---

### Step 4. Make your bot an administrator

Why: as an admin, the bot can read the group's messages and manage topics. Without this, Hermes cannot see most of what you write in the group.

**App:** Telegram for Mac

**Click path:**
1. Open the group from Step 3.
2. Click the **group name** at the top of the chat. The group info panel opens.
3. Click **Edit** at the **top right** of the group info panel.
4. Click **Administrators**.
5. Click **Add Admin** (or **Add Administrator**). [VERIFY: exact button text]
6. Click your bot. Check that the handle under the name is your bot's handle from Step 1.
7. A list of admin rights appears. Leave them as they are, but make sure **Manage Topics** is switched on. [VERIFY: right is named "Manage Topics" on Mac]
8. Click **Save** (or **Done**). [VERIFY: button name on the rights screen]

**What you should see:** your bot listed under **Administrators** in the group.

**Watch out:**
- **Edit is the word "Edit" at the top right of the group info panel.** The **more** button (three dots) is a different button and does not lead to Administrators.
- If your bot is not in the list in step 6, it was not added in Step 3. Go back to Step 3.

**If you don't see this:** send us a screenshot of the group info panel.

_Last verified: [date to fill in]_

---

### Step 5. Turn on Topics in the group

**App:** Telegram for Mac

**Click path:**
1. Open the group.
2. Click the **group name** at the top of the chat.
3. Click **Edit** at the **top right** of the group info panel.
4. Find **Topics** and switch it **on**. [VERIFY: switch is named "Topics" and sits on the Edit screen]
5. Leave the panel by clicking the back arrow at the top left of the panel, or click anywhere in the chat. [VERIFY: how to leave the Edit screen] You do not need to press any save button; this setting saves by itself.

**What you should see:** the group now shows a list of topics instead of one single chat. There is already one topic called **General**.

**Watch out:**
- **The blue check mark at the top right of a chat is not Save.** It is **Select messages**, which only selects messages. Do not click it. The Topics switch saves by itself.
- If you made more than one group, check the group name at the top matches the one from Step 3 before you switch Topics on.

**If you don't see this:** send us a screenshot of the Edit screen.

_Last verified: [date to fill in]_

---

### Step 6. Create three topics: builds, trading, capture

**App:** Telegram for Mac

**Click path (do this three times, once per topic):**
1. Click the group in the chat list on the left. You should see its topics: for now only **General**. [VERIFY: where the topic list appears on Mac]
2. Click **Create Topic** (or **New Topic**). [VERIFY: button name and where it sits]
3. Type the topic name exactly as written, in lowercase:
   - first time: `builds`
   - second time: `trading`
   - third time: `capture`
4. Click **Create**. [VERIFY: button name]

**What you should see:** four topics in the group list: **General**, **builds**, **trading** and **capture**.

**Watch out:**
- Spell the names exactly, in lowercase, with no extra spaces. Hermes uses these names to know where to post.
- Do not delete or rename **General**.
- Ignore any choice of topic icon or color; it does not matter.

**If you don't see this:** send us a screenshot of the topic list.

_Last verified: [date to fill in]_

---

### Step 7. Hide reasoning messages

What this means: Hermes can post its "thinking" (reasoning) before each answer. Hiding it keeps your topics clean, so you only see the answers.

Do this step only after we tell you Hermes is switched on. Before that, the bot will not answer.

**App:** Telegram for Mac

**Click path:**
1. Open your bot's private chat from Step 2 (not the group).
2. Type the text below in the message box and press Return:

```
/reasoning hide
```

3. Wait for the bot to confirm.
4. Open the group, open any topic, and send the same command there too.

**What you should see:** a short reply from the bot saying reasoning display is now off. [VERIFY: exact confirmation wording] After this, answers appear without a separate thinking message.

**Watch out:**
- Type it exactly: a slash, the word `reasoning`, one space, the word `hide`.
- If the bot says you are not allowed to use this command, send us a screenshot; we will give your account permission.
- If thinking messages come back later (for example after an update), send the command again and tell us. [VERIFY: whether this setting survives a Hermes restart in your setup]

**If you don't see this:** send us a screenshot.

_Last verified: [date to fill in]_

---

### Step 8. Set your bot's profile picture

**App:** Telegram for Mac, plus Finder (to find your image file)

**Before you start:** have a square image ready (PNG or JPG). Find it in Finder.

**Click path:**
1. Open the **BotFather** chat (blue check mark, handle @BotFather).
2. Type the text below and press Return:

```
/setuserpic
```

3. BotFather shows a list of your bots as buttons. **Click your bot's button first.** Check the handle.
4. BotFather asks for the new photo.
5. Now drag your image file from Finder and drop it into the BotFather chat.
6. If Telegram asks how to send it, choose to send it as a **photo**, not as a file. [VERIFY: drop options shown on Mac]
7. Click **Send**. [VERIFY: button name]

**What you should see:** BotFather says the profile photo was updated. Your bot's chat shows the new picture. It can take a few minutes to appear.

**Watch out:**
- **Order matters: choose the bot first, then drop the image.** If you drop the image before choosing the bot, BotFather ignores it. Start again from item 2.
- If you have several bots, pick the one with the handle from Step 1.

**If you don't see this:** send us a screenshot.

_Last verified: [date to fill in]_

---

### You're done

Send us a message (not in the group) that says "Telegram steps done". We will run a test message in each topic and confirm everything works.
