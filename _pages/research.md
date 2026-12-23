---
title: "Research"
layout: gridlay
permalink: /research/
description: "Research projects by Wenhao Yang and the XRAI Lab at Lamar University: AR/VR/MR for robotics, human-robot interaction, immersive training, and industrial XR."
---

# Research

<h2 class="sr-only">All research projects</h2>

{% assign kw_string = "" %}
{% for item in site.data.web.research %}
  {% if item.keywords %}
    {% for kw in item.keywords %}
      {% if kw and kw != "" %}{% assign kw_string = kw_string | append: kw | append: "|||" %}{% endif %}
    {% endfor %}
  {% endif %}
{% endfor %}
{% assign kw_array = kw_string | split: "|||" | uniq | sort %}

{% assign yr_string = "" %}
{% for item in site.data.web.research %}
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

<form class="research-filter-bar" data-filter-form data-target="researchList" data-noun="project" markdown="0">
<fieldset class="filter-tabs" data-tabs="focus">
<legend class="sr-only">Research area</legend>
<label class="filter-tab"><input type="radio" name="focus" value="" checked><span>All</span><span class="filter-tab-count"></span></label>
{% for area in site.data.web.research_areas %}<label class="filter-tab"><input type="radio" name="focus" value="{{ area.id }}"><span>{{ area.name }}</span><span class="filter-tab-count"></span></label>
{% endfor %}</fieldset>
<input type="search" class="pub-search" name="q" placeholder="Search by title or keyword..." aria-label="Search by title or keyword">
<label class="filter-select"><span class="sr-only">Keyword</span>
<select name="keyword" data-match="keywords" data-searchable>
<option value="">All keywords</option>
{% for kw in kw_array %}{% if kw != "" %}<option value="{{ kw | downcase | escape }}">{{ kw }}</option>{% endif %}{% endfor %}
</select></label>
<label class="filter-select"><span class="sr-only">Year</span>
<select name="year" data-match="year">
<option value="">All years</option>
{% for yr in year_array %}{% if yr != "" %}<option value="{{ yr }}">{{ yr }}</option>{% endif %}{% endfor %}
</select></label>
<button type="reset" class="filter-reset" hidden>Clear all</button>
</form>
<p class="filter-count" data-filter-count role="status"></p>

{% assign sorted_research = site.data.web.research | sort: "end_date" | reverse %}
<div class="research-feed" id="researchList">
{% for item in sorted_research %}
{% assign kw_joined = item.keywords | join: "|" %}
{% assign card_start_yr = item.start_date | split: "-" | first %}
{% if item.end_date %}{% assign card_end_yr = item.end_date | split: "-" | first %}{% else %}{% assign card_end_yr = 'now' | date: "%Y" %}{% endif %}
{% assign card_id = item.title | slugify %}
{% assign focus_joined = item.focus | join: "|" %}
{% assign project_post = site.posts | where: "project_id", card_id | first %}
{% assign focus_names = "" %}
{% for f in item.focus %}{% assign _area = site.data.web.research_areas | where: "id", f | first %}{% if _area %}{% if focus_names != "" %}{% assign focus_names = focus_names | append: ", " %}{% endif %}{% assign focus_names = focus_names | append: _area.name %}{% endif %}{% endfor %}
<article class="research-row" id="{{ card_id }}" data-research-searchable data-keywords="{{ kw_joined | downcase | escape }}" data-search="{{ kw_joined | escape }}" data-focus="{{ focus_joined }}" data-start-year="{{ card_start_yr }}" data-end-year="{{ card_end_yr }}">
<div class="research-row-cover">
{% if item.image and item.image != "" %}
{% include card_media.html image=item.image alt=item.title %}
{% else %}
{% include card_media.html image="research/placeholder.svg" alt=item.title %}
{% endif %}
</div>
<div class="research-row-body">
{% if item.start_date or focus_names != "" %}
<p class="research-row-meta">{% if item.start_date %}<span>{{ item.start_date | append: "-01" | date: "%b %Y" }} &ndash; {% if item.end_date %}{{ item.end_date | append: "-01" | date: "%b %Y" }}{% else %}Present{% endif %}</span>{% endif %}{% if focus_names != "" %}<span class="research-row-focus">{% if item.start_date %}<span class="bc-dot" aria-hidden="true">&middot;</span>{% endif %}{{ focus_names }}</span>{% endif %}</p>
{% endif %}
<h3 class="research-row-title">{% if project_post %}<a href="{{ site.url }}{{ site.baseurl }}{{ project_post.url }}">{{ item.title }}</a>{% else %}{{ item.title }}{% endif %}</h3>
{% if item.authors or item.mentors or item.collaborators %}
<div class="research-meta research-row-people">
{% include research_people.html people=item.authors icon="fa-solid fa-user" %}
{% include research_people.html people=item.mentors icon="fa-solid fa-graduation-cap" %}
{% include research_people.html people=item.collaborators icon="fa-solid fa-handshake" %}
</div>
{% endif %}
<div class="research-row-desc" data-clamp>
<p class="research-row-abstract js-clamp-text" id="{{ card_id }}-abstract">{{ item.abstract }}</p>
<button type="button" class="js-clamp-toggle" aria-expanded="false" aria-controls="{{ card_id }}-abstract" hidden><span class="js-clamp-label">Show more</span> <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
</div>
{% assign has_link = false %}
{% if item.links.paper and item.links.paper != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.webpage and item.links.webpage != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.video and item.links.video.size > 0 %}{% assign has_link = true %}{% endif %}
{% if item.links.bib and item.links.bib != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.poster and item.links.poster != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.slide and item.links.slide != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.github and item.links.github != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.arxiv and item.links.arxiv != "" %}{% assign has_link = true %}{% endif %}
{% if item.links.supplementary and item.links.supplementary != "" %}{% assign has_link = true %}{% endif %}
{% if has_link %}
<div class="research-row-links">{% include research_links.html links=item.links %}
</div>
{% endif %}
</div>
</article>
{% endfor %}
</div>

<p class="filter-empty" data-filter-empty hidden>Nothing matches these filters. Try a different search, or clear the filters.</p>

<script src="{{ "/assets/js/filters.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
