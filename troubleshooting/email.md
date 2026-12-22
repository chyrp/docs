---
title: E-mail isn't sent
description: Why Chyrp's e-mails, such as activation and password resets, don't arrive, and how to fix PHP mail() on shared hosting or your own server.
checked: 2.19.0
---

# E-mail isn't sent

Chyrp sends e-mail with PHP's `mail()` function, which hands each message to the server's own mail program. Chyrp has no SMTP setting of its own: when the server can't send mail, neither can Chyrp.

## What Chyrp sends

- **Lost Password:** a link to reset the password, then a second e-mail with the new password.
- **Registration:** a link to activate the account, when **Activate by email** is on in **Settings → Users**.
- **Comments:** with the Comment System module on, a note to commenters who asked to hear about new comments on a post.

They all come from the **Contact E-Mail Address** in **Settings → General**.

## What you see

| Message | What it means |
| --- | --- |
| `E-Mail could not be sent. Your password hasn't changed.` | The server refused the Lost Password e-mail. |
| `There was an error emailing the activation link to your email address.` | The server refused the activation e-mail. The account exists but isn't active. |
| A success message, and no e-mail ever comes | The server accepted the message, then lost it, or the receiving side filed it as spam or rejected it. |

When `mail()` fails, PHP also writes a line to its error log, for example:

```text
PHP Warning:  mail(): Sendmail exited with non-zero exit code 1 in /var/www/blog/includes/helpers/http.php on line 378
```

## Check the spam folder first

Mail from a web server often lands in spam, more so without a sender of your own domain. Look there, and mark the message as not spam.

Then set **Contact E-Mail Address** in **Settings → General** to an address at your site's own domain, such as `blog@example.com`. Receiving servers trust a sender that matches the server's domain more than a free mail address.

## Fix sending on shared hosting

Hosts set up `mail()` for you, but some turn it off or limit it.

1. Look in your hosting panel for a mail or PHP setting such as **PHP mail**, **Sendmail** or **Outgoing mail**, and make sure it's on.
2. Create the address you use as **Contact E-Mail Address** as a real mailbox in the panel. Some hosts only send from addresses they know.
3. If e-mail still doesn't arrive, ask your host whether `mail()` works on your plan and what limits it has.

## Fix sending on your own server

A new server often has no mail program, so `mail()` has nowhere to send to. One fix is a relay such as [msmtp](https://marlam.de/msmtp/) that passes every message on to a mail service you already have: your mail provider, or a sending service.

1. Install it. On Debian and Ubuntu:

    ```sh
    sudo apt install msmtp
    ```

2. Put your mail service's details into `/etc/msmtprc`:

    ```text
    defaults
    auth           on
    tls            on
    logfile        /var/log/msmtp.log

    account        relay
    host           smtp.example.com
    port           587
    from           blog@example.com
    user           blog@example.com
    passwordeval   cat /etc/msmtp-password

    account default : relay
    ```

    `from` is the address msmtp sends from. Use the same address as **Contact E-Mail Address** in **Settings → General**, which Chyrp names as the sender of its e-mails: many mail services refuse a message whose sender isn't the account's own address.

3. Put the password into `/etc/msmtp-password`, and let only root and the web server's user read it. msmtp runs as the web server's user, so that user also needs to write its log:

    ```sh
    sudo chown root:www-data /etc/msmtp-password /etc/msmtprc
    sudo chmod 640 /etc/msmtp-password /etc/msmtprc
    sudo touch /var/log/msmtp.log
    sudo chown www-data /var/log/msmtp.log
    ```

    Use the web server's user of your system in place of `www-data`.

4. Tell PHP to use it. In the `php.ini` that your web server's PHP reads (for PHP-FPM, often `/etc/php/8.x/fpm/php.ini`):

    ```ini
    sendmail_path = "/usr/bin/msmtp -t"
    ```

5. Restart PHP-FPM, or Apache if it runs PHP itself.
6. Go to your site's **Lost Password** page and ask for a link for your own account. The e-mail arrives, and `/var/log/msmtp.log` shows a line for it.

> [!TIP]
> A module can send Chyrp's e-mail another way: Chyrp passes every message through the `send_mail` filter first. See [Triggers](../develop/triggers.md).

## Let people in while e-mail is broken

- **Someone can't activate their account:** go to **Manage → Users**, edit the user, tick **Approved?** (1), check the **Group** (2) and click **Update**. For an account waiting for activation, the menu shows the default group for new users, the group its activation link would have put it in.
- **Someone forgot their password:** edit the user in **Manage → Users**, type a new password in **New Password?** and **Confirm**, click **Update**, and give them the password.
- **You forgot your own password:** see [Locked out of the admin](locked-out.md).
- **Stop asking new users to activate by e-mail:** clear **Activate by email** in **Settings → Users** until mail works.

![Editing a user, with the Approved? box (1) and the Group menu (2) marked.](../images/troubleshooting/email/edit-user-approved.webp)

Next: [Uploads fail or are too large](uploads.md)
