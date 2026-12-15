---
title: TurboKitchen
description: A recipe website that uses one editorial record to publish recipes online and schedule social posts around mealtimes.
date: 2026-12-08
draft: false
category: Publishing automation
tone: green
image: /images/turbokitchen.svg
website: https://turbokitchen.co.uk/
workflow:
  title: From recipe to reader
  steps:
    - title: Prepare the recipe
      detail: Store the ingredients, method and photograph together in Directus.
    - title: Publish online
      detail: Make the recipe available on the website and record the publication date.
    - title: Schedule a post
      detail: Pair the photograph with a short introduction and queue the recipe link for the first comment.
    - title: Check the history
      detail: Look up previous publications before picking the next recipe to share.
---

## A recipe has more than one publication date

A soup recipe might go live on the website in September, appear on Facebook on a cold November morning and become relevant again the following winter. A single date on the recipe can't tell an editor which of those things happened.

We separated the recipe from its publishing history. Directus holds the ingredients, instructions and photograph. A separate log records when and where each recipe appears. Sharing the soup again leaves the original website date intact.

## Giving each channel the right content

The website needs the full method. Someone scrolling through Facebook before lunch needs a photo, a reason to try the dish and a way to find the recipe.

The scheduling workflow uses the same recipe record for both. It selects lunch ideas for the morning and dinner ideas for mid-afternoon, then queues a photo post in OpenPost with the recipe link in the first comment.
