---
title: "Projects"
layout: gridlay
permalink: /projects/
description: "Software and open resources built by Wenhao Yang, including the open-source AR Beam Learning Module for Meta Quest, an AR/VR/MR/XR resource list on GitHub, and Wherefold, a bilingual US travel platform built on a curated database of attractions."
---

# Projects

<h2 class="sr-only">All projects</h2>

Software and open resources I have built and maintain, from open-source research tools to side projects.

{% assign stack_string = "" %}
{% for item in site.data.web.projects %}
  {% if item.stack %}
    {% for tech in item.stack %}
      {% if tech and tech != "" %}{% assign stack_string = stack_string | append: tech | append: "|||" %}{% endif %}
    {% endfor %}
  {% endif %}
{% endfor %}
{% assign stack_array = stack_string | split: "|||" | uniq | sort %}

{% assign yr_string = "" %}
{% for item in site.data.web.projects %}
  {% if item.start_date %}
    {% assign start_yr = item.start_date | split: "-" | first | plus: 0 %}
    {% if item.end_date %}
      {% assign end_yr = item.end_date | split: "-" | first | plus: 0 %}
    {% else %}
      {% assign end_yr = 'now' | date: "%Y" | plus: 0 %}
    {% endif %}
    {% for y in (start_yr..end_yr) %}
      {% assign yr_string = yr_string | append: y | append: "|||" %}
    {% endfor %}
  {% endif %}
{% endfor %}
{% assign year_array = yr_string | split: "|||" | uniq | sort | reverse %}

<form class="research-filter-bar" data-filter-form data-target="projectList" data-noun="project" markdown="0">
<input type="search" class="pub-search" name="q" placeholder="Search by name, technology, or keyword..." aria-label="Search by name, technology, or keyword">
<label class="filter-select"><span class="sr-only">Technology</span>
<select name="tech" data-match="stack">
<option value="">All technologies</option>
{% for tech in stack_array %}{% if tech != "" %}<option value="{{ tech | downcase | escape }}">{{ tech }}</option>{% endif %}{% endfor %}
</select></label>
<label class="filter-select"><span class="sr-only">Year</span>
<select name="year" data-match="year">
<option value="">All years</option>
{% for yr in year_array %}{% if yr != "" %}<option value="{{ yr }}">{{ yr }}</option>{% endif %}{% endfor %}
</select></label>
<button type="reset" class="filter-reset" hidden>Clear all</button>
</form>
<p class="filter-count" data-filter-count role="status"></p>

{% assign sorted_projects = site.data.web.projects | sort: "end_date", "last" | reverse %}
<div class="research-feed" id="projectList">
{% for item in sorted_projects %}
{% assign stack_joined = item.stack | join: "|" %}
{% assign card_start_yr = item.start_date | split: "-" | first %}
{% if item.end_date %}{% assign card_end_yr = item.end_date | split: "-" | first %}{% else %}{% assign card_end_yr = 'now' | date: "%Y" %}{% endif %}
{% assign card_id = item.title | slugify %}
{% assign writeup_url = "" %}
{% if item.links.blog and item.links.blog != "" %}{% unless item.links.blog contains "://" %}{% assign writeup_url = item.links.blog | prepend: site.baseurl | prepend: site.url %}{% endunless %}{% endif %}
<article class="research-row" id="{{ card_id }}" data-project-searchable data-stack="{{ stack_joined | downcase | escape }}" data-search="{{ stack_joined | escape }}" data-start-year="{{ card_start_yr }}" data-end-year="{{ card_end_yr }}">
<div class="research-row-cover">
{% if item.image and item.image != "" %}
<img src="{{ site.url }}{{ site.baseurl }}/images/{{ item.image }}" alt="{{ item.title }}" loading="lazy">
{% else %}
<span class="research-row-cover-fallback" aria-hidden="true"><i class="fa-solid fa-laptop-code"></i></span>
{% endif %}
</div>
<div class="research-row-body">
{% if item.start_date or item.status %}
<p class="research-row-meta">{% if item.start_date %}<span>{{ item.start_date | append: "-01" | date: "%b %Y" }} &ndash; {% if item.end_date %}{{ item.end_date | append: "-01" | date: "%b %Y" }}{% else %}Present{% endif %}</span>{% endif %}{% if item.status and item.status != "" %}<span>{% if item.start_date %}<span class="bc-dot" aria-hidden="true">&middot;</span>{% endif %}{{ item.status }}</span>{% endif %}</p>
{% endif %}
<h3 class="research-row-title">{% if writeup_url != "" %}<a href="{{ writeup_url }}">{{ item.title }}</a>{% else %}{{ item.title }}{% endif %}</h3>
{% if item.role and item.role != "" %}
<div class="research-meta research-row-people">
<span><i class="fa-solid fa-user"></i> {{ item.role }}</span>
</div>
{% endif %}
<div class="research-row-desc" data-clamp>
<p class="research-row-abstract js-clamp-text" id="{{ card_id }}-abstract">{{ item.abstract }}</p>
<button type="button" class="js-clamp-toggle" aria-expanded="false" aria-controls="{{ card_id }}-abstract" hidden><span class="js-clamp-label">Show more</span> <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
</div>
{% assign has_link = false %}
{% if item.links.webpage and item.links.webpage != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.github and item.links.github != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.demo and item.links.demo != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.docs and item.links.docs != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.blog and item.links.blog != "" %}{% assign has_link = true %}{% endif %}
{% if has_link %}
<div class="research-row-links">{% if item.links.webpage and item.links.webpage != "" %}<a href="{{ item.links.webpage }}" target="_blank" class="research-link"><i class="fa-solid fa-globe"></i> Visit site</a>{% endif %}{% if item.links.github and item.links.github != "" %}<a href="{{ item.links.github }}" target="_blank" class="research-link"><i class="fa-brands fa-github"></i> GitHub</a>{% endif %}{% if item.links.demo and item.links.demo != "" %}<a href="{{ item.links.demo }}" target="_blank" class="research-link"><i class="fa-brands fa-youtube"></i> Demo</a>{% endif %}{% if item.links.docs and item.links.docs != "" %}<a href="{{ item.links.docs }}" target="_blank" class="research-link"><i class="fa-regular fa-file-lines"></i> Docs</a>{% endif %}{% if item.links.blog and item.links.blog != "" %}{% if item.links.blog contains "://" %}<a href="{{ item.links.blog }}" target="_blank" class="research-link"><i class="fa-solid fa-pen-nib"></i> Blog post</a>{% else %}<a href="{{ site.url }}{{ site.baseurl }}{{ item.links.blog }}" class="research-link"><i class="fa-solid fa-pen-nib"></i> Blog post</a>{% endif %}{% endif %}
</div>
{% endif %}
</div>
</article>
{% endfor %}
</div>

<p class="filter-empty" data-filter-empty hidden>Nothing matches these filters. Try a different search, or clear the filters.</p>

<script src="{{ "/assets/js/filters.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
