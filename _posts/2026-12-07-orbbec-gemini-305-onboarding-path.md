---
layout: post
title: "Getting Started with the Orbbec Gemini 305"
date: 2026-12-07
categories: ["Teaching & Learning"]
cover: "blog/equip_orbbec_gemini_305.webp"
tags: ["equipment", "orbbec", "depth-camera", "computer-vision", "ros2", "tutorial"]
equipment_id: orbbec-gemini-305
---

The Gemini 305 is a small stereo depth camera that Orbbec designed to sit on a robot's wrist. It is 42 × 42 × 23 mm, weighs 68 g, and works best between 7 and 50 cm, which is the distance between a gripper and the object it is about to pick up. Our other Orbbec cameras look at a scene from across the room. This one looks at the last half meter of a grasp.

If you have used the Gemini 335L, most of what you know carries over, because both cameras run on the same SDK. Read [Getting Started with Our Orbbec Depth Cameras](/blogs/orbbec-cameras-onboarding-path/) first if you have not used any Orbbec camera before. This post covers what is different about the 305.

## How to use this

- **Use Orbbec SDK v2.** The Gemini 305 is listed as supported in SDK v2 and in the `v2-main` branch of the ROS 2 driver. Do not install SDK v1 for it.
- **The ROS 2 launch file is not named after the camera.** The driver groups the 305 with the Gemini 301 series, so you start it with `gemini_301_series.launch.py`. There is no `gemini_305.launch.py`.
- **Look at the camera in Orbbec Viewer before you write code.** If depth looks wrong in the viewer at your working distance, your code will not fix it.
- **You can borrow the camera while you work through the material.** Ask me and I will arrange it. It is signed out through me, not self-served.
- **Everything below is free**, and the SDK and ROS 2 driver are open source.

## 1. When to use the Gemini 305

Start here to make sure it is the right camera for your project.

| | Gemini 305 | Gemini 335L |
| --- | --- | --- |
| Depth technology | Stereo | Active and passive stereo |
| Baseline | 18 mm | 95 mm |
| Depth range | Ideal 7–50 cm; operating 4–100 cm and beyond | Optimal 0.25–6 m; works from 0.17 m |
| Depth resolution | Up to 1280 × 800 at 30 fps | Up to 1280 × 800 at 30 fps |
| Depth field of view | 88° × 65° | 90° × 65° |
| Color | Up to 1280 × 800 at 60 fps | Up to 1280 × 800 at 60 fps |
| Size and weight | 42 × 42 × 23 mm, 68 g | Larger, with a rugged housing |
| Environment | IP54 | Indoors or outdoors, IP65 |
| Software | Orbbec SDK v2 | Orbbec SDK v2 (recommended) |

| Resource | What it is | Why bother |
| --- | --- | --- |
| [Gemini 305 product page](https://www.orbbec.com/products/stereo-vision-camera/gemini-305/) | Orbbec's specs for the Gemini 305 | Range, precision, field of view, and power |
| [Gemini 305 documentation](https://doc.orbbec.com/documentation/Gemini%20305%20Documentation) | Orbbec's documentation hub for the camera | Firmware releases, CAD files, and links to the SDK guides |

The short baseline is the reason for both its strength and its limit. Two lenses 18 mm apart can still match the same point at a few centimeters, where a wide-baseline camera cannot. The same short baseline makes depth noisier as distance grows, so past about half a meter the 335L or an Astra+ is the better tool. Choose the 305 when the camera moves with the arm and the objects are close. Choose one of the others when the camera stays still and watches a whole workspace.

## 2. Software (Orbbec SDK v2)

| Resource | What it is | Why bother |
| --- | --- | --- |
| [Orbbec SDK v2](https://github.com/orbbec/OrbbecSDK_v2) | The SDK for the Gemini 305, for C, C++, and Python | Opening the camera, aligning depth to color, and reading frames |
| [Orbbec SDK v2 releases](https://github.com/orbbec/OrbbecSDK_v2/releases) | Prebuilt downloads | The SDK and Orbbec Viewer |
| [Install Orbbec SDK](https://doc.orbbec.com/documentation/Orbbec%20Gemini%20330%20Series%20Documentation/Install%20Orbbec%20SDK) | Orbbec's installation guide | Setting up the SDK on your computer |
| [Update Firmware](https://doc.orbbec.com/documentation/Orbbec%20Gemini%20330%20Series%20Documentation/Update%20Firmware%20(Gemini%20330%20Series)) | Orbbec's firmware update guide | Bringing the camera up to the version the SDK expects |
| [ROS 2 driver, `v2-main` branch](https://github.com/orbbec/OrbbecSDK_ROS2/tree/v2-main) | Orbbec's ROS 2 wrapper built on SDK v2 | Depth, color, and point clouds as ROS 2 topics |
| [ROS 2 driver, camera devices](https://orbbec.github.io/OrbbecSDK_ROS2/en/source/camera_devices/1_overview/introduction.html) | The wrapper's manual for cameras | Supported models, launch files, and parameters |

Check the firmware first. The SDK README has a table of supported devices with a minimum and a recommended firmware version for each one, and Orbbec Viewer shows the version on your camera. If yours is below the minimum, update it before you debug anything else.

## 3. Using it on a robot arm

Relevant once you mount the camera on an arm.

- **Calibrate the camera to the flange, not to the robot base.** On the wrist, the camera moves every time the arm moves. What you need is the fixed transform between the camera and the tool flange, found by hand-eye calibration. Measure it once, write it down, and do not let the mount shift.
- **Plan the view as well as the grasp.** At 7 to 50 cm the camera sees only a small patch of the table. Decide where the arm should stop to look before it reaches, and keep the gripper fingers out of the image if you can.
- **Check depth at your actual working distance.** Put a flat board at the distance your grasp will happen and compare the reading with a ruler. It takes ten minutes and tells you whether the setup is good enough for the task.

## What comes next

Once you have frames coming in and know where the camera sits on the arm, come see me and we will scope a first task. Bring a specific object you want the robot to find and pick; "learn the camera" is not a task and you have already done it by this point.
