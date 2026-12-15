---
layout: post
title: "Getting Started with the Orbbec Pulsar ME450 3D LiDAR"
date: 2026-12-07
categories: ["Teaching & Learning"]
cover: "blog/equip_orbbec_pulsar_me450.webp"
tags: ["equipment", "orbbec", "lidar", "point-cloud", "ros2", "tutorial"]
equipment_id: orbbec-pulsar-me450-3d-lidar
---

The Pulsar ME450 is a 3D scanning LiDAR. It measures distance by timing laser pulses (direct time of flight, dToF) and sweeps them across a 270° horizontal and 60° vertical field of view, out to 45 m on bright targets and 15 m on dark ones. It also has a 6-axis IMU inside. Use it when a robot needs to see the shape of a room, a corridor, or a yard, not the details of one object on a table.

It comes from the same company as our depth cameras and runs on the same SDK, but almost everything else is different. It does not plug in over USB, it needs its own power supply, and you talk to it over Ethernet. Most first-day problems with this sensor are power or network problems, so this post starts there.

## How to use this

- **It needs 9 to 28 V DC power.** The datasheet lists 24 V as typical and under 6 W of draw. Your laptop cannot power it. Ask me for the cable and a power supply before you start, and do not wire bare leads yourself.
- **It talks over Ethernet, not USB.** The factory IP address is `192.168.1.100`. Give your computer a static address on the same subnet (for example `192.168.1.10`) before you look for it in any software.
- **Use Orbbec SDK v2.6.3 or later.** LiDAR support was added to the SDK and to the `v2-main` branch of the ROS 2 driver in that version range. Older releases will not find the sensor.
- **Look at the point cloud in Orbbec Viewer before you write code.** The viewer shows the LiDAR's output and lets you change its settings. If the cloud looks wrong there, check mounting and settings first.
- **You can borrow the sensor while you work through the material.** Ask me and I will arrange it. It is signed out through me, not self-served.
- **Everything below is free**, and the SDK and ROS 2 driver are open source.

## 1. What the sensor sees

Start here regardless of what your project is about.

| Item | Pulsar ME450 |
| --- | --- |
| Measurement principle | dToF, 905 nm laser, Class 1 |
| Range | 0.1–45 m at 90% reflectivity; 0.1–15 m at 10% |
| Accuracy and precision | ±30 mm; ≤20 mm (1σ) |
| Horizontal field of view | 270° |
| Vertical field of view | 60°, or 45° or 30° if you set it |
| Measurement rate | 200,000 points per second |
| Rotation rate | 10, 15, or 20 Hz (default 20 Hz) |
| IMU | Built-in, 6-axis |
| Time sync | PTP, GPS, PPS |
| Interface | M12 8-pin connector, 100 Mbps Ethernet |
| Power | 9–28 V DC (24 V typical), under 6 W typical |
| Size and weight | 65 × 65 × 83 mm, about 270 g |
| Environment | IP67, −20 °C to 55 °C |

| Resource | What it is | Why bother |
| --- | --- | --- |
| [Pulsar ME450 product page](https://www.orbbec.com/products/lidar/pulsar-me450/) | Orbbec's overview of the sensor | Scanning modes and typical uses |
| [ME450 datasheet (PDF)](https://orbbec-debian-repos-aws.s3.amazonaws.com/product/Orbbec%20Pulsar%20Series%20ME450%20Datasheet%20V1.1.pdf) | Full specifications, wiring, and scan patterns | The source for every number in this post |
| [Pulsar series documentation](https://doc.orbbec.com/documentation/Orbbec%20Pulsar%20Series%20Documentation) | Orbbec's documentation hub for the series | Datasheets, CAD files, and links to the SDK and drivers |
| [ME450 CAD files (ZIP)](https://orbbec-debian-repos-aws.s3.amazonaws.com/product/Pulsar_ME450_CAD_file.zip) | 3D drawings of the sensor | Designing a mount that does not block the laser |

Two parts of the field of view surprise people. First, the 90° that the sensor does not cover is on the connector side. Point the connector at whatever you do not need to see, which is usually the robot itself. Second, the vertical field of view is not centered on the horizon. By default it runs from 7° below horizontal to 53° above it. Mounted flat on top of a robot, the sensor sees walls and ceilings well but very little of the floor near the robot. If you need the floor, plan the mount height and tilt before you build anything.

## 2. Scan patterns and point density

Relevant once you can see a point cloud and want a better one.

The sensor scans in a sine-shaped path, with a motor turning a mirror horizontally and a MEMS mirror moving the beam vertically. You can choose between repetitive scanning, which traces the same path every turn, and non-repetitive scanning, which shifts the path each turn so the cloud fills in over time. Repetitive scanning also has 2x and 4x dense settings.

Rotation rate and density trade off against each other. The average horizontal spacing between scan lines, from the datasheet:

| Rotation rate | Normal | 2x dense | 4x dense |
| --- | --- | --- | --- |
| 10 Hz | 1.64° | 0.82° | 0.41° |
| 15 Hz | 2.45° | 1.23° | 0.61° |
| 20 Hz | 3.27° | 1.64° | 0.82° |

Narrowing the vertical field of view also makes the vertical spacing finer: about 0.66° at 60°, 0.495° at 45°, and 0.33° at 30°. In non-repetitive mode, density grows with how long you accumulate. Orbbec compares 0.1 s, 0.5 s, and 1 s of data to a 16-, 64-, and 128-line spinning LiDAR. A moving robot gets a sparse but fresh cloud, while a robot standing still can wait and get a dense one. Pick the setting for your task rather than keeping the default.

## 3. Software (Orbbec SDK v2 and ROS 2)

| Resource | What it is | Why bother |
| --- | --- | --- |
| [Orbbec SDK v2](https://github.com/orbbec/OrbbecSDK_v2) | Orbbec's SDK, which covers the LiDAR as well as the cameras | Connecting to the sensor and reading its data |
| [Orbbec SDK v2 releases](https://github.com/orbbec/OrbbecSDK_v2/releases) | Prebuilt downloads | The SDK and Orbbec Viewer |
| [ROS 2 driver, `v2-main` branch](https://github.com/orbbec/OrbbecSDK_ROS2/tree/v2-main) | Orbbec's ROS 2 wrapper built on SDK v2 | Point clouds as ROS 2 topics, started with `lidar.launch.py` |
| [ROS 2 driver, LiDAR devices](https://orbbec.github.io/OrbbecSDK_ROS2/en/source/lidar_devices/index.html) | The wrapper's manual for LiDARs | Setting up the driver for the ME450 |

The ROS 2 driver supports Humble and Jazzy, among other distributions. The Pulsar documentation also lists an older standalone LiDAR driver and host tool. Those are for a different model, the SL450, and Orbbec has stopped maintaining them. Do not use them for the ME450.

## 4. Using the point cloud well

Relevant once data is flowing.

- **Know the sensor's own frame.** The origin is the optical center inside the head, not the base. The X axis points toward the connector, and Z points up. The datasheet's installation drawing shows where the origin sits relative to the mounting holes. Use it to write down the transform from the sensor to your robot.
- **Use the IMU when the sensor moves.** On a moving robot each scan is taken over a short period, and the robot moves during it. The built-in IMU lets mapping software correct for that motion. Many LiDAR-inertial mapping packages use both streams.
- **Sync clocks before fusing sensors.** If you combine the LiDAR with a camera or a robot's odometry, set up time synchronization first. The sensor supports PTP, GPS, and PPS. Without a common clock, small timing errors become large position errors once the robot is moving.
- **Check range against something you can measure.** Put a flat wall or board at a known distance and compare. The datasheet's accuracy figures were measured under lab conditions, and dark, shiny, or wet surfaces will do worse.

## What comes next

Once you have a clean point cloud in the frame of your robot, come see me and we will scope a first task. Bring a specific thing you want the robot to map, detect, or measure; "learn the LiDAR" is not a task and you have already done it by this point.
