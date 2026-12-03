---
title: "Two XRAI Lab Posters at the O.U.R. 2026 Fall Conference"
date: 2026-11-13
summary: "Paniz Bioucki presented a proposed review of how VR first responder studies measure situation awareness and workload, and Rezwanul Ashraf Ruddro presented a voice-driven AI tutor for a virtual robotics workshop."
cover: lab/news/2026-11-13-our-fall-conference/posters-cover.jpg
cover_alt: "Paniz Bioucki and Rezwanul Ashraf Ruddro standing beside their posters at boards 7 and 8"
tags: [conference, poster, student, vr, first-responders, llm, robotics]
---
On November 13, 2026, two Doctor of Engineering students from the XRAI Lab,
**Paniz Bioucki** and **Rezwanul Ashraf Ruddro**, presented posters at the
**O.U.R. 2026 Fall Conference**, held by the Lamar University Office of
Undergraduate Research. Their posters were next to each other, at boards 7
and 8.

## Measuring situation awareness and workload in VR first responder training

Paniz presented **"Measurement of Situation Awareness and Workload in VR-Based
First Responder Training and Emergency Response Research,"** a proposed
integrative literature review. Traditional first responder training is costly
and resource-intensive, so extended reality (XR) is used more and more for it.
However, it is not clear how XR studies measure situation awareness (SA) and
workload, or whether their results can be compared. The review is expected to
map the tools these studies use and how the tools are scored and reported.

For the poster, she coded a pilot set of 12 studies, screened from 21 records
(16 from an existing review spreadsheet and 5 from a supplementary search). In
this pilot set, 11 of the 12 studies measured workload, mostly with NASA-TLX,
2 measured SA, and only 1 measured both. NASA-TLX was also used on different
scales, and key details were often not reported, which limits comparison across
studies. These counts are preliminary, and the full review will test whether the
same patterns hold across the wider literature.

![Paniz Bioucki in front of her poster on situation awareness and workload measurement in VR first responder training](/images/lab/news/2026-11-13-our-fall-conference/paniz-poster.jpg)

## A voice-driven AI tutor in a virtual robotics workshop

Rezwanul presented **"Learning by Doing, Without the Danger: Voice-Driven AI
Tutors in a Virtual Robotics Workshop."** Industrial robots are costly, and one
wrong move can damage the robot or hurt the student. One instructor also serves
many students, which limits each student's hands-on time. VR trainers usually
follow fixed scripts, while LLM tutors can answer questions but cannot see or
show the machine.

To address this, he built a spoken AI tutor that stands at each station of a
virtual robotics workshop (UR10e, UR3e, PLC, and mill). The student holds the X
button and asks a question. Whisper transcribes the speech, and a local Llama
model answers from the station's notes. The tutor then lights up and moves the
part it names (gripper, elbow, and so on) and reads the answer aloud. The whole
pipeline runs offline on one PC. The UR10e tutor, by the way, is an avatar of
me.

For hands-on practice, the student moves the UR10e into a pose ready to pick up
a part, one step at a time. Hints come in three levels, and an inverse
kinematics (IK) autopilot can first show the robot doing a full pick-and-place
by itself. In three live voice test sessions, the median reply time was 0.5 s
with Llama 3.2 3B and 0.9 s with Llama 3 8B. So far the system has been tested
by the developer, and answer correctness has not been rated by humans yet. The
next step is a pilot study with engineering students.

![Rezwanul Ashraf Ruddro in front of his poster on voice-driven AI tutors in a virtual robotics workshop](/images/lab/news/2026-11-13-our-fall-conference/ruddro-poster.jpg)

**Update (December 2, 2026):** This poster won Third Place for Poster
Presentation in the Graduate STEM category. See
[the award post](/lab/news/our-fall-conference-2026-poster-award/), or read the
[full poster](/files/posters/2026_Learning_by_Doing_Poster.pdf).

Congratulations to both of them.
