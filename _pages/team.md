---
title: "Team"
layout: gridlay
permalink: /team/
description: "Members of the XRAI Lab at Lamar University, led by Dr. Wenhao Yang: doctoral, master's, and undergraduate researchers, alumni, and collaborators."
---
{%- comment -%}
Team roster. Lived on /lab/ (as _includes/lab_team.html) from v3.0.0 until it
moved back here to keep the Lab page short. Students come from people.yml
(show_team: true), grouped by mentoring_role. Join the Lab stays on /lab/.
{%- endcomment -%}
# Team

<h2 class="team-group-title">Principal Investigator</h2>

<div class="section-card">
<div class="pi-card">
<img src="{{ site.url }}{{ site.baseurl }}/images/{{ site.photo }}" class="pi-photo" alt="{{ site.name }}" loading="lazy" width="160" height="160">
<div>
<h3 class="pi-name">{{ site.name }}</h3>
<p style="font-style: italic; color: var(--text-secondary); margin: 0;">{{ site.title }}</p>
{% if site.department %}<p style="color: var(--text-secondary); margin: 0;">{{ site.department }}</p>{% endif %}
{% if site.college %}<p style="color: var(--text-secondary); margin: 0;">{{ site.college }}</p>{% endif %}
<p style="color: var(--text-tertiary); font-size: 0.9rem; margin: 0;">{{ site.institution }}{% if site.institution_location %}, {{ site.institution_location }}{% endif %}</p>
{% if site.office or site.phone %}<p class="pi-office" style="color: var(--text-tertiary); font-size: 0.9rem; margin: 0;">{% if site.office %}Office: {{ site.office }}{% endif %}{% if site.office and site.phone %} · {% endif %}{% if site.phone %}Tel: <a href="tel:{{ site.phone | remove: '-' }}">{{ site.phone | remove_first: '+1-' }}</a>{% endif %}</p>{% endif %}
<div class="pi-links">
{% if site.email %}<a href="mailto:{{ site.email }}" class="icon-link" title="Email" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>{% endif %}
{% if site.links.cv and site.links.cv != "" %}<a href="{{ site.url }}{{ site.baseurl }}/{{ site.links.cv }}" class="icon-link" title="CV" aria-label="CV"><i class="ai ai-cv"></i></a>{% endif %}
{% if site.links.google_scholar and site.links.google_scholar != "" %}<a href="{{ site.links.google_scholar }}" class="icon-link" title="Google Scholar" aria-label="Google Scholar"><i class="ai ai-google-scholar"></i></a>{% endif %}
{% if site.links.github and site.links.github != "" %}<a href="{{ site.links.github }}" class="icon-link" title="GitHub" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>{% endif %}
{% if site.links.researchgate and site.links.researchgate != "" %}<a href="{{ site.links.researchgate }}" class="icon-link" title="ResearchGate" aria-label="ResearchGate"><i class="ai ai-researchgate"></i></a>{% endif %}
{% if site.links.orcid and site.links.orcid != "" %}<a href="{{ site.links.orcid }}" class="icon-link" title="ORCID" aria-label="ORCID"><i class="ai ai-orcid"></i></a>{% endif %}
{% if site.links.twitter and site.links.twitter != "" %}<a href="{{ site.links.twitter }}" class="icon-link" title="Twitter" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>{% endif %}
{% if site.links.linkedin and site.links.linkedin != "" %}<a href="{{ site.links.linkedin }}" class="icon-link" title="LinkedIn" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>{% endif %}
{% if site.links.youtube and site.links.youtube != "" %}<a href="{{ site.links.youtube }}" class="icon-link" title="YouTube" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>{% endif %}
</div>
</div>
</div>
</div>

{% assign visible_students = site.data.web.people.students | where_exp: "s", "s.show_team == true" %}
{% if visible_students.size > 0 %}
{% comment %}
Same category/label vocabulary as about.md's "Students and Mentoring" list, so a
member's mentoring_role decides both places at once. Anyone without a
mentoring_role falls through to the unlabelled grid rendered last.
A group may hold several roles (comma-separated): master_advisor (thesis)
and master_mentor (non-thesis) both show under "Master's Students".
{% endcomment %}
{% assign student_groups = "doctoral_advisor;master_advisor,master_mentor;undergraduate_advisor;high_school_advisor" | split: ";" %}
{% assign grouped_roles = "doctoral_advisor,master_advisor,master_mentor,undergraduate_advisor,high_school_advisor" | split: "," %}
{% assign student_group_labels = "Doctoral Students,Master's Students,Undergraduate Researchers,High School Researchers" | split: "," %}
{% assign grouped_count = 0 %}
{% for group in student_groups %}
{% assign group_roles = group | split: "," %}
{% assign group_students = visible_students | where: "mentoring_role", group_roles[0] %}
{% for role in group_roles offset: 1 %}
{% assign more_students = visible_students | where: "mentoring_role", role %}
{% assign group_students = group_students | concat: more_students %}
{% endfor %}
{% if group_students.size > 0 %}
{% assign grouped_count = grouped_count | plus: group_students.size %}
<h2 class="team-group-title">{{ student_group_labels[forloop.index0] }}</h2>

<div class="team-grid">
{% for member in group_students %}
{% include team_card.html member=member %}
{% endfor %}
</div>
{% endif %}
{% endfor %}

{% if grouped_count < visible_students.size %}
<div class="team-grid team-grid-ungrouped">
{% for member in visible_students %}
{% unless grouped_roles contains member.mentoring_role %}
{% include team_card.html member=member %}
{% endunless %}
{% endfor %}
</div>
{% endif %}
{% endif %}

{% if site.data.web.people.alumni.size > 0 %}
<h2 class="team-group-title">Alumni</h2>

<div class="section-card">
<table class="alumni-table">
<thead>
<tr><th>Name</th><th>Degree</th><th>Duration</th><th>Thesis</th><th>Current Position</th></tr>
</thead>
<tbody>
{% assign sorted_alumni = site.data.web.people.alumni | sort: "year_end" | reverse %}
{% for member in sorted_alumni %}
<tr>
<td data-label="Name">{% if member.website and member.website != "" %}<a href="{{ member.website }}" target="_blank">{{ member.name }}</a>{% else %}{{ member.name }}{% endif %}</td>
<td data-label="Degree">{{ member.degree }}</td>
<td data-label="Duration">{% if member.year_start %}{{ member.year_start }}{% if member.year_end %} – {{ member.year_end }}{% endif %}{% endif %}</td>
<td data-label="Thesis" style="font-style: italic;">{{ member.thesis }}</td>
<td data-label="Current Position">{{ member.current_position }}</td>
</tr>
{% endfor %}
</tbody>
</table>
</div>
{% endif %}

{% assign collab_list = site.data.web.people.collaborators | where_exp: "c", "c.show_collaborator == true" | sort: "last_name" %}
{% if collab_list.size > 0 %}
<h2 class="team-group-title">Collaborators</h2>

<div class="section-card">
<table class="alumni-table">
<thead>
<tr><th>Name</th><th>Affiliation</th></tr>
</thead>
<tbody>
{% for c in collab_list %}
<tr>
<td data-label="Name">{% if c.website and c.website != "" %}<a href="{{ c.website }}" target="_blank">{{ c.name }}</a>{% else %}{{ c.name }}{% endif %}</td>
<td data-label="Affiliation">{% if c.email and c.email != "" %}<a href="mailto:{{ c.email }}">{{ c.affiliation }}</a>{% else %}{{ c.affiliation }}{% endif %}</td>
</tr>
{% endfor %}
</tbody>
</table>
</div>
{% endif %}

<h2 class="team-group-title">Administrative Support</h2>

<a href="mailto:hmartindale@lamar.edu">Heather Martindale</a> is helping us (and other groups) with administration.
