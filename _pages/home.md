---
title: "Home"
layout: homelay
permalink: /
description: "Wenhao Yang is an Assistant Professor of Industrial and Systems Engineering at Lamar University and directs the XRAI Lab, researching AR/VR/MR, robotics, and human-robot interaction."
---

<h1 class="home-hero">{{ site.name }}</h1>
<p class="home-hero-sub">{{ site.title }}, {{ site.institution }}</p>

## About me

I study how people operate, supervise, and work next to robots.
{: .home-lead}

Robots are moving from fenced cells into plants and field sites,
where a person still has to decide what the robot should do and when to step in. In the [XRAI Lab]({{ site.url }}{{ site.baseurl }}/lab),
we use extended reality (XR) and AI to connect the two sides: the operator sees what the robot sees, and the robot responds to
what the person is doing. We test these systems on real arms and mobile robots. The same XR methods support our work on training,
where we build scenarios such as a flooded building or a crime scene.

I joined the [Department of Industrial and Systems Engineering](https://www.lamar.edu/engineering/industrial/) at
[Lamar University](https://www.lamar.edu) in Fall 2024, after receiving my Ph.D. from
[Rochester Institute of Technology (RIT)](https://www.rit.edu) in 2023. My work has appeared in
[leading venues]({{ site.url }}{{ site.baseurl }}/publications) in robotics, AI, and manufacturing, including IROS, ICCV, NeurIPS, the Journal of Intelligent
Manufacturing, and the ASME Journal of Computing and Information Science in Engineering. Before Lamar, I built XR systems at
Meta Reality Labs and the OPPO US Research Center.

I have extensive experience in developing and [teaching]({{ site.url }}{{ site.baseurl }}/teaching) hands-on courses on collaborative robots, robotics,
and AR/VR in manufacturing, and I am passionate about making complex technologies accessible and impactful.

**Prospective students:** see [how to join the lab]({{ site.url }}{{ site.baseurl }}/lab/#join-the-lab).

Outside the lab, I build [software]({{ site.url }}{{ site.baseurl }}/projects), most recently
[Wherefold](https://wherefold.com), a bilingual travel guide to 5,110 US attractions.

<ul class="home-areas" markdown="0">
{% for area in site.data.web.research_areas %}{% assign area_count = 0 %}{% for r in site.data.web.research %}{% if r.focus contains area.id %}{% assign area_count = area_count | plus: 1 %}{% endif %}{% endfor %}<li><a href="{{ site.url }}{{ site.baseurl }}/research/?focus={{ area.id }}"><span>{{ area.name }}</span><span class="home-areas-count">{{ area_count }}<span class="sr-only"> projects</span></span></a></li>
{% endfor %}</ul>

## Selected Research

{% assign selected_research = site.data.web.research | where_exp: "item", "item.home_order" | sort: "home_order" %}
<div class="home-projects-grid" markdown="0">
{% for item in selected_research %}
{% assign card_id = item.title | slugify %}
<a href="{{ site.url }}{{ site.baseurl }}/research/#{{ card_id }}" class="home-project-card">
{% if item.image and item.image != "" %}
<span class="home-project-media">{% include card_media.html image=item.image alt="" %}</span>
{% endif %}
<div class="home-project-card-body">
<h3>{{ item.title }}</h3>
<p>{{ item.abstract | truncatewords: 20 }}</p>
</div>
</a>
{% endfor %}
</div>

<p style="margin-top: var(--space-4);"><a href="{{ site.url }}{{ site.baseurl }}/research/">See all research &rarr;</a></p>

{% if site.data.web.projects and site.data.web.projects.size > 0 %}
## Software I've Built

{% assign sorted_projects = site.data.web.projects | sort: "end_date" | reverse %}
<div class="home-software-list" markdown="0">
{% for item in sorted_projects limit:2 %}
{% assign card_id = item.title | slugify %}
{% assign project_url = site.url | append: site.baseurl | append: "/projects/#" | append: card_id %}
<article class="home-software-card">
{% if item.image and item.image != "" %}
<a class="home-software-card-media" href="{{ project_url }}" tabindex="-1" aria-hidden="true">
<img src="{{ site.url }}{{ site.baseurl }}/images/{{ item.image }}" alt="" loading="lazy">
</a>
{% endif %}
<div class="home-software-card-body">
<h3><a href="{{ project_url }}">{{ item.title }}</a></h3>
{% if item.status or item.role or item.start_date %}
<div class="home-software-meta">
{% if item.status and item.status != "" %}<span class="home-software-status">{{ item.status }}</span>{% endif %}
{% if item.role and item.role != "" %}<span>{{ item.role }}</span>{% endif %}
{% if item.start_date %}<span>{{ item.start_date }}{% if item.end_date %}&ndash;{{ item.end_date }}{% else %}&ndash;Present{% endif %}</span>{% endif %}
</div>
{% endif %}
<div data-clamp>
<p class="js-clamp-text" id="home-{{ card_id }}-abstract">{{ item.abstract }}</p>
<button type="button" class="js-clamp-toggle" aria-expanded="false" aria-controls="home-{{ card_id }}-abstract" hidden><span class="js-clamp-label">Show more</span> <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
</div>
{% if item.stack %}
<div class="home-software-stack">
{% for tech in item.stack limit:6 %}<span>{{ tech }}</span>{% endfor %}{% if item.stack.size > 6 %}<span>+{{ item.stack.size | minus: 6 }} more</span>{% endif %}
</div>
{% endif %}
<a class="home-software-cta" href="{{ project_url }}">View project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
</div>
</article>
{% endfor %}
</div>

<p style="margin-top: var(--space-4);"><a href="{{ site.url }}{{ site.baseurl }}/projects/">See all projects &rarr;</a></p>
{% endif %}
