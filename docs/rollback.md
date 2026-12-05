# Undoing a change

Every time your website is saved to GitHub, the previous version is kept. Nothing is ever overwritten. Going back is always possible.

## The easy way

Open the folder in your assistant and say **"undo that"** or **"put it back how it was before the last change"**. It finds the last saved version, restores it, saves that as a new version, and Cloudflare publishes it in about a minute. Your history stays intact; the undo is itself just another saved version.

To go further back: **"show me the last five saved versions"**, then **"go back to the one before we changed the hours"**.

## The emergency way

If the live site must change this minute and your assistant is not to hand, Cloudflare can put an earlier version live on its own: open your project at dash.cloudflare.com, **Deployments → All deployments**, find a good one, click its three-dot menu, **Rollback to this deployment**. That changes what visitors see but not your files, so next time you open the folder in your assistant, say "undo the last change" as well so the two match again.

## The one undo that is not in here

Your domain is the exception to all of the above. Where your domain points is held at your registrar, not in this folder, so nothing in your files and nothing in Git can put it back. The undo is your registrar login, which is why your assistant writes your old nameservers down before it changes them and tells you to keep that login somewhere you can find it.

If the site and your email both stop after a domain change, say **"the website and my email have both stopped"**. Two things cause that and both are undone in the same place, in a few minutes of clicking: putting the old nameservers back, or switching DNSSEC off. What you cannot hurry is the internet forgetting the old answer, which is up to a day on a `.com` and about an hour on a `.com.au`. Nothing is lost while you wait; mail sent to you is retried for several days and lands when the domain answers again.

## What is happening underneath

Git keeps a list of every save, each with the short description your assistant wrote at the time. "Undo" is `git revert`, which creates a new save that reverses an earlier one. Nothing is deleted, so you can undo the undo.

## What never happens

Your assistant does not rewrite or delete history, does not force-push, and does not reset your files to an older state by throwing newer saves away. If you ever see anyone suggest `git reset --hard` or `--force` for your website, the answer is no.
