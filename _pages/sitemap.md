---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

{% include base_path %}

A list of the pages, research entries, and projects published on this site. An [XML sitemap]({{ base_path }}/sitemap.xml) is also available.

<h2>Pages</h2>
{% include archive-pages.html %}

{% for collection in site.collections %}
  {% unless collection.output == false or collection.label == "posts" %}
    <h2>{{ collection.label | capitalize }}</h2>
    {% for item in collection.docs %}
      {% include archive-single.html post=item %}
    {% endfor %}
  {% endunless %}
{% endfor %}
