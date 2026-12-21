---
title: reCAPTCHA module
description: 'Stop bots from registering on your Chyrp site with Google reCAPTCHA v3: get the keys, enter them and switch the check on.'
checked: 2.17.0
---

# reCAPTCHA module

The reCAPTCHA module checks each registration on your site with Google reCAPTCHA v3. Visitors see no puzzle: Google scores how likely it is that a person filled in the form, and Chyrp turns away registrations that score too low.

It protects the registration form only. Turn it on if your site lets visitors register (**Settings → Users**, **Registration**) and bots are signing up.

## Set it up

You need a Google account, and three steps: get the keys, enter them, and switch the check on.

### Get the keys from Google

1. Go to [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin) and sign in.
2. Create a new site. Choose **Score based (v3)** as its type.
3. Under domains, add your site's domain, such as `example.com`.
4. Copy the **site key** and the **secret key** Google shows you.

### Enter them in Chyrp

1. Go to **Extend → Modules** and click **Enable** next to **reCAPTCHA**.
2. Go to **Settings → reCAPTCHA**.
3. Paste the site key in **Site Key** and the secret key in **Secret Key**.
4. Click **Update**.

### Switch the check on

1. Go to **Settings → Users**.
2. Tick **Enable Recaptcha**.
3. Click **Update**.

The messages at the top of **Settings → reCAPTCHA** disappear once both keys are saved and **Enable Recaptcha** is on.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| **Site Key** | Empty | The public key, sent to visitors' browsers with the registration form. |
| **Secret Key** | Empty | The private key Chyrp uses to ask Google for the score. Once saved, the field stays empty and says "(saved; leave empty to keep)". To change the key, paste the new one; to remove it, tick **Remove the saved secret key**. |
| **Minimum Score** | `0.5` | The lowest score Chyrp accepts, from `0.0` (likely a bot) to `1.0` (likely a person). Raise it if bots still get through, lower it if people are turned away. |

reCAPTCHA does nothing until both keys are saved, and nothing while **Enable Recaptcha** is off.

## What visitors see

The registration form looks as before; Google's small reCAPTCHA badge appears in a corner of the page. When a registration scores below **Minimum Score**, or the check can't reach Google, Chyrp shows "Incorrect captcha code. Please try again." and doesn't create the account.

## If something goes wrong

- **Every registration fails with "Incorrect captcha code. Please try again."** Check that the keys are for **Score based (v3)**, that your domain is listed with them at Google, and that your server can reach `www.google.com`. Lower **Minimum Score** if all three are right.
- **Bots still register.** Make sure **Enable Recaptcha** is ticked under **Settings → Users**, then raise **Minimum Score** to `0.7`.

Turning the module off deletes both keys and the minimum score. To turn it on again, enter the keys again.

Next: [Modules](index.md)
