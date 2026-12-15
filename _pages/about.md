---
permalink: /
title: ""
author_profile: true
share: false
comments: false
---

<section id="research">
  <h2>Research</h2>

  <div class="portfolio-list">
    {% assign research_items = site.research | sort: "order" %}
    {% for item in research_items %}
      <a class="portfolio-card" href="{{ item.url | relative_url }}">
        <div class="portfolio-card__text">
          <h3>{{ item.title }}</h3>
          <p>{{ item.excerpt }}</p>
        </div>

        {% if item.preview_image %}
          <img
            class="portfolio-card__image"
            src="{{ item.preview_image | relative_url }}"
            alt="{{ item.title }}"
          >
        {% endif %}
      </a>
    {% endfor %}
  </div>
</section>

<section id="projects">
  <h2>Projects</h2>

  <div class="portfolio-list">
    {% assign project_items = site.projects | sort: "order" %}
    {% for item in project_items %}
      <a class="portfolio-card{% if item.title == 'Choreography' %} portfolio-card--choreography{% elsif item.title == 'NotesChoreo' %} portfolio-card--notechero{% endif %}" href="{{ item.url | relative_url }}">
        <div class="portfolio-card__text">
          <h3>{{ item.title }}</h3>
          <p>{{ item.excerpt }}</p>
          {% if item.homepage_note %}
            <p class="portfolio-card__note">{{ item.homepage_note }}</p>
          {% endif %}
        </div>

        {% if item.preview_image %}
          <img
            class="portfolio-card__image"
            src="{{ item.preview_image | relative_url }}"
            alt="{{ item.title }}"
          >
        {% endif %}
      </a>
    {% endfor %}
  </div>
</section>
