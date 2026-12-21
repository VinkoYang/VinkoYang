---
layout: post
title: "What Is OpenUSD? A Hands-On Primer for NVIDIA Omniverse and Isaac Sim"
date: 2026-12-21
categories: ["Teaching & Learning"]
cover: "blog/what-is-openusd-a-primer-for-omniverse.webp"
tags: ["openusd", "usd", "omniverse", "isaac-sim", "simulation", "digital-twin", "tutorial"]
---

Our lab started using NVIDIA Isaac Sim this month for robot simulation. Isaac Sim is built on NVIDIA Omniverse, and every scene, robot and sensor you load into it is stored as Universal Scene Description (USD). Students who open Isaac Sim for the first time usually learn the buttons quickly. What takes longer is understanding why a robot they imported from URDF turns into a tree of `.usd` files, why an edit in one place does not change the original asset, and what "layers" and "references" mean in the Stage panel.

This post is the short introduction I wish I could hand to every new student. It explains what Omniverse is, what USD is, and the handful of USD ideas you need before Isaac Sim stops feeling like a black box. All the code below runs on an ordinary Python installation without a GPU. I ran every example on December 21, 2026 with `usd-core` 26.11 on Python 3.14, and the outputs shown are copied from that run.

## Omniverse and USD in one paragraph each

**Omniverse.** NVIDIA's documentation describes Omniverse as "a collection of accelerated libraries and microservices for developing physical AI simulation applications and agentic workflows" ([NVIDIA Omniverse docs](https://docs.nvidia.com/omniverse/index.html)). In practice it is a set of building blocks: RTX ray-traced rendering and sensor simulation, PhysX-based physics, storage and streaming services, and the Kit SDK for building desktop applications from extensions. Isaac Sim is one of those Kit applications (our install at `D:\isaacsim` ships its own `kit\kit.exe`). Omniverse needs an NVIDIA RTX GPU for rendering, which is why it runs on the lab workstation and not on a laptop with integrated graphics.

**USD.** USD is the scene description that every Omniverse library reads and writes. The same documentation says "NVIDIA Omniverse is built on OpenUSD (Universal Scene Description), the open-source framework developed by Pixar." Pixar announced in August 2015 that it would open-source USD and published the code in July 2016 ([Pixar press release](https://openusd.org/dev/press_opensource_release.html)). In 2023 Pixar, Adobe, Apple, Autodesk and NVIDIA formed the Alliance for OpenUSD (AOUSD) to turn it into an open standard ([NVIDIA newsroom](https://nvidianews.nvidia.com/news/aousd-to-drive-open-standards-for-3d-content)), and AOUSD ratified the OpenUSD Core Specification 1.0 on December 17, 2025 ([Linux Foundation](https://www.linuxfoundation.org/press/alliance-for-openusd-announces-core-specification-1.0-the-universal-language-for-building-3d-worlds)). "USD" and "OpenUSD" refer to the same thing; the second name is the one AOUSD and NVIDIA use now.

A note on dates. Omniverse has changed shape several times, and many tutorials online describe tools that no longer exist. The Omniverse Launcher was deprecated on October 1, 2025 ([NVIDIA legacy tools](https://developer.nvidia.com/omniverse/legacy-tools)), and applications such as USD Composer are now listed under legacy documentation. If a tutorial starts with "open the Launcher and install Create," skip it. The USD part of those tutorials is still valid, since USD itself has been stable for years.

## What problem USD solves

A film shot or a robot work cell is assembled from many assets made by different people in different tools. A mechanical engineer exports the robot from CAD, a student adds sensors, someone else builds the room, and a fourth person tunes the lighting. Most 3D file formats (OBJ, FBX, STL, glTF) treat a scene as one file that one person owns. If two people edit it, one of them overwrites the other.

USD handles this differently. A scene is not one file. It is a set of files, called **layers**, that USD combines at load time into a single view called the **stage**. Each person writes their changes into their own layer, and USD decides which opinion wins when two layers disagree. The original asset is never touched. This idea, called **composition**, is the main reason Pixar built USD and the main reason NVIDIA chose it for Omniverse.

USD is also a C++ library, with Python bindings, that reads layers, composes them and answers queries such as "what is the color of this cube at frame 12?" The files are what you see on disk. The library is what Isaac Sim actually uses.

## The vocabulary you need

| Term | What it means | Isaac Sim example |
| --- | --- | --- |
| **Stage** | The composed scene you are looking at, built from one or more layers | Everything in the Stage panel |
| **Layer** | One file of scene description (`.usda`, `.usdc` or `.usd`) | `turtlebot4.usd`, your saved scene |
| **Prim** | A node in the scene tree, such as a mesh, a light, a camera or an empty group | `/World/turtlebot4/base_link` |
| **Path** | The address of a prim, written like a file path | `/World/Lights/DomeLight` |
| **Attribute** | A typed value on a prim, possibly changing over time | `size`, `radius`, `physics:mass` |
| **Relationship** | A pointer from one prim to another | A mesh's bound material |
| **Schema** | A definition of what a prim is (`Cube`, `Camera`) or what extra behavior it has (`PhysicsRigidBodyAPI`) | The Add > Physics menu applies API schemas |
| **Composition arc** | A rule that pulls one layer or prim into another: sublayer, reference, payload, variant set, inherit, specialize | A robot placed in your scene by reference |

Two kinds of schema are worth separating early. A *typed* schema (USD calls it an IsA schema) gives a prim its type, and a prim has only one. An *API* schema adds a bundle of properties to a prim of any type, and a prim can have many. A cube that should fall and collide is a `Cube` with `PhysicsRigidBodyAPI` and `PhysicsCollisionAPI` applied. We will build one below.

## Setup

You do not need Omniverse or a GPU for this section. Pixar publishes the USD Python modules on PyPI as `usd-core`:

```bash
python -m venv usd-env
usd-env\Scripts\activate          # on macOS or Linux: source usd-env/bin/activate
pip install usd-core
python -c "from pxr import Usd; print(Usd.GetVersion())"
```

On our machine the last line printed `(0, 26, 11)`. The modules live in a package called `pxr`, a leftover of USD's Pixar origin. `usd-core` contains the Python library only. The `usdview` viewer and command-line tools such as `usdcat` come with a full USD build, such as the prebuilt downloads on [NVIDIA's OpenUSD page](https://developer.nvidia.com/openusd). For now, open the `.usda` files in a text editor, or in Isaac Sim with File > Open.

## Example 1: your first stage

This is Pixar's own Hello World ([OpenUSD tutorial](https://openusd.org/release/tut_helloworld.html)). It creates a stage with a group and a sphere and saves it as a text file.

```python
from pxr import Usd, UsdGeom

stage = Usd.Stage.CreateNew("hello.usda")
UsdGeom.Xform.Define(stage, "/hello")
UsdGeom.Sphere.Define(stage, "/hello/world")
stage.GetRootLayer().Save()
```

The saved `hello.usda`:

```usda
#usda 1.0

def Xform "hello"
{
    def Sphere "world"
    {
    }
}
```

`Xform` is a transformable group, the USD equivalent of an empty GameObject in Unity. `def` means "define this prim here." The sphere has no attributes written because a `Sphere` has a default radius of 1 in its schema, and USD stores only the values you set.

USD has two main file encodings. `.usda` is human-readable text, which is what we use here. `.usdc` is a binary format that is smaller and much faster to load, and large assets are usually stored this way. A `.usd` file can be either one, and the library detects which. A third form, `.usdz`, is a zip package of USD files and textures, which Apple uses for AR Quick Look on iPhone and iPad.

## Example 2: references, and editing without touching the original

Here is the idea that makes USD different. We save a simple robot base as its own asset file, then place two copies of it in a lab scene by **reference**, and change the color of only one copy.

```python
from pxr import Usd, UsdGeom, Gf

# The asset, saved as its own file
asset = Usd.Stage.CreateNew("robot_base.usda")
root = UsdGeom.Xform.Define(asset, "/RobotBase")
body = UsdGeom.Cube.Define(asset, "/RobotBase/Body")
body.GetSizeAttr().Set(0.5)
body.GetDisplayColorAttr().Set([(0.6, 0.6, 0.6)])
asset.SetDefaultPrim(root.GetPrim())
asset.GetRootLayer().Save()

# The scene, with two references to the same asset
scene = Usd.Stage.CreateNew("lab_scene.usda")
UsdGeom.Xform.Define(scene, "/Lab")
for i, name in enumerate(["Robot_A", "Robot_B"]):
    prim = scene.DefinePrim(f"/Lab/{name}")
    prim.GetReferences().AddReference("./robot_base.usda")
    UsdGeom.XformCommonAPI(prim).SetTranslate(Gf.Vec3d(2.0 * i, 0, 0))

# Paint only Robot_B red, in the scene file
b = UsdGeom.Cube(scene.GetPrimAtPath("/Lab/Robot_B/Body"))
b.GetDisplayColorAttr().Set([(0.9, 0.2, 0.2)])
scene.GetRootLayer().Save()
```

The saved `lab_scene.usda`:

```usda
#usda 1.0

def Xform "Lab"
{
    def "Robot_A" (
        prepend references = @./robot_base.usda@
    )
    {
        double3 xformOp:translate = (0, 0, 0)
        uniform token[] xformOpOrder = ["xformOp:translate"]
    }

    def "Robot_B" (
        prepend references = @./robot_base.usda@
    )
    {
        double3 xformOp:translate = (2, 0, 0)
        uniform token[] xformOpOrder = ["xformOp:translate"]

        over "Body"
        {
            color3f[] primvars:displayColor = [(0.9, 0.2, 0.2)]
        }
    }
}
```

Three things are worth reading closely in this output.

- The scene file contains no cube. It only says "bring in `robot_base.usda` here." The geometry stays in the asset file, which is still gray after the script runs.
- The red color is written as `over "Body"`. An **over** is an opinion about a prim that is defined somewhere else. It does nothing on its own and only takes effect when it lands on top of a real prim.
- Querying the composed stage gives `[(0.6, 0.6, 0.6)]` for `Robot_A` and `[(0.9, 0.2, 0.2)]` for `Robot_B`. The scene's opinion is stronger than the asset's, so it wins for that one robot.

The same thing happens when you drag a robot asset into an Isaac Sim scene. Your scene holds a reference (or a payload) and your edits. If NVIDIA or a classmate later updates the robot asset, every scene that references it picks up the change the next time it opens, and your local edits stay on top. A **payload** is a reference that can be left unloaded, which lets you open a large factory scene and load only the cell you are working on.

## Example 3: variant sets

A **variant set** stores several alternative versions of a prim in one place and lets the user pick one. A gripper with interchangeable tools is a natural example.

```python
from pxr import Usd, UsdGeom

stage = Usd.Stage.CreateNew("gripper.usda")
gripper = UsdGeom.Xform.Define(stage, "/Gripper").GetPrim()
vset = gripper.GetVariantSets().AddVariantSet("toolType")
for v in ["parallel", "suction"]:
    vset.AddVariant(v)

vset.SetVariantSelection("parallel")
with vset.GetVariantEditContext():
    UsdGeom.Cube.Define(stage, "/Gripper/FingerLeft")
    UsdGeom.Cube.Define(stage, "/Gripper/FingerRight")

vset.SetVariantSelection("suction")
with vset.GetVariantEditContext():
    UsdGeom.Cylinder.Define(stage, "/Gripper/SuctionCup")

vset.SetVariantSelection("parallel")
stage.GetRootLayer().Save()
```

Switching the selection changes which children the gripper has. With `parallel` selected, its children are `['FingerLeft', 'FingerRight']`; with `suction` selected, the only child is `['SuctionCup']`. Both versions live in the same file:

```usda
def Xform "Gripper" (
    variants = {
        string toolType = "parallel"
    }
    prepend variantSets = "toolType"
)
{
    variantSet "toolType" = {
        "parallel" {
            def Cube "FingerLeft"
            {
            }

            def Cube "FingerRight"
            {
            }

        }
        "suction" {
            def Cylinder "SuctionCup"
            {
            }

        }
    }
}
```

In robotics, variant sets are a clean way to keep a low-polygon collision version and a detailed visual version of a part, or several sensor configurations of the same robot, without copying files.

## Example 4: layers, and who wins

The last idea is the **layer stack**. One layer can list other layers as sublayers, and USD stacks them like transparent sheets, the first one on top. In this example person A builds a table, person B writes a layer that only changes its size, and a shot layer combines both.

```python
from pxr import Usd, UsdGeom, Sdf

# Person A: the table
base = Sdf.Layer.CreateNew("base.usda")
base_stage = Usd.Stage.Open(base)
UsdGeom.Cube.Define(base_stage, "/Table").GetSizeAttr().Set(1.0)
base.Save()

# Person B: one opinion about size, nothing else
edits = Sdf.Layer.CreateNew("edits.usda")
edits_stage = Usd.Stage.Open(edits)
over = edits_stage.OverridePrim("/Table")
over.CreateAttribute("size", Sdf.ValueTypeNames.Double).Set(2.0)
edits.Save()

# The shot: the stronger layer goes first
shot = Sdf.Layer.CreateNew("shot.usda")
shot.subLayerPaths.append("./edits.usda")
shot.subLayerPaths.append("./base.usda")
shot.Save()

stage = Usd.Stage.Open("shot.usda")
attr = stage.GetPrimAtPath("/Table").GetAttribute("size")
print(attr.Get())   # 2.0
```

Person B's whole file is four lines:

```usda
#usda 1.0

over "Table"
{
    custom double size = 2
}
```

The composed size is `2.0`, and `attr.GetPropertyStack()` lists the opinions from strongest to weakest as `edits.usda`, then `base.usda`. If you swap the two `append` lines, the table goes back to size 1. Isaac Sim's Layer panel shows the same stack for the scene you have open. You can add a sublayer, choose which layer receives your edits, and mute or save each layer separately.

When different kinds of arcs disagree, USD resolves them in a fixed order of strength, remembered by the acronym LIVRPS: **L**ocal opinions (the layer stack itself), **I**nherits, **V**ariant sets, **R**eferences, **P**ayloads, **S**pecializes. The current OpenUSD glossary adds Relocates between variant sets and references and spells it LIVERPS ([OpenUSD glossary](https://openusd.org/release/glossary.html)). For a beginner the practical rule is shorter: what you write in your own layer beats what you brought in by reference.

## Two more things USD stores

**Time.** Any attribute can hold values at time codes instead of one value. USD interpolates between them.

```python
from pxr import Usd, UsdGeom, Gf

stage = Usd.Stage.CreateInMemory()
stage.SetStartTimeCode(0)
stage.SetEndTimeCode(48)
ball = UsdGeom.Sphere.Define(stage, "/Ball")
xf = UsdGeom.XformCommonAPI(ball)
xf.SetTranslate(Gf.Vec3d(0, 0, 0), 0)
xf.SetTranslate(Gf.Vec3d(0, 5, 0), 24)
xf.SetTranslate(Gf.Vec3d(0, 0, 0), 48)
```

The file stores three samples under `xformOp:translate.timeSamples`. Asking for frame 12, which was never written, returns `(0, 2.5, 0)`, halfway between the samples at 0 and 24. Animation and recorded motion are stored this way.

**Physics.** Physics in USD is a set of API schemas from the `UsdPhysics` module, which is part of the same `usd-core` package.

```python
from pxr import Usd, UsdGeom, UsdPhysics

stage = Usd.Stage.CreateInMemory()
UsdPhysics.Scene.Define(stage, "/PhysicsScene")
box = UsdGeom.Cube.Define(stage, "/Box")
UsdPhysics.RigidBodyAPI.Apply(box.GetPrim())
UsdPhysics.CollisionAPI.Apply(box.GetPrim())
UsdPhysics.MassAPI.Apply(box.GetPrim()).CreateMassAttr(2.0)
```

The result:

```usda
def PhysicsScene "PhysicsScene"
{
}

def Cube "Box" (
    prepend apiSchemas = ["PhysicsRigidBodyAPI", "PhysicsCollisionAPI", "PhysicsMassAPI"]
)
{
    float physics:mass = 2
}
```

The box is still a `Cube`. The three API schemas add mass and tell a physics engine that it is a rigid body that can collide. This explains a common Isaac Sim mistake. A prim with `RigidBodyAPI` but no `CollisionAPI` has mass and feels gravity, but nothing stops it, so it falls through the floor. When an imported robot link drops through the ground or passes through a table, check which of these schemas are on it before anything else.

## What USD is used for

With these pieces in place, the main uses of USD are easier to see.

- **Robot simulation.** Isaac Sim imports URDF and MJCF robot descriptions into USD, adds physics and sensor schemas, and renders camera and lidar data from the same stage. Training data for perception models can be generated by changing variants and attributes in a script.
- **Digital twins.** A factory or a lab can be described as a set of layers: the building from architecture software, the machines from CAD, and live sensor values written into a separate layer. Each team keeps its own file.
- **Collaboration.** Because edits are separate layers, several people can work on one scene without overwriting each other, and each change can be reviewed or removed on its own.
- **Moving between tools.** Blender, Houdini, Maya, Unreal and Unity can all read or write USD, either natively or through plugins. Support varies, especially for physics and materials, so test a round trip before you depend on one.
- **AR on Apple devices.** `.usdz` is the format iOS uses for AR Quick Look, so the same asset can appear in a simulation and on a phone.

USD also has limits worth knowing. The Core Specification 1.0 standardizes the data model, the file formats and composition, but it does not define materials, physics behavior or rendering ([CG Channel](https://www.cgchannel.com/2025/12/aousd-releases-the-first-openusd-core-specification/)). Two applications can therefore read the same physics schema and simulate it differently. Composition is also powerful enough to be confusing. When a value is not what you expect, the answer is almost always a stronger opinion in a layer you forgot about, and `GetPropertyStack()` or Isaac Sim's Layer panel will show you where it comes from.

## Where to go next

| Resource | Why |
| --- | --- |
| [OpenUSD tutorials](https://openusd.org/release/tut_usd_tutorials.html) | Pixar's own sequence, starting with Hello World and references |
| [OpenUSD glossary](https://openusd.org/release/glossary.html) | The precise definition of every term above, worth bookmarking |
| [Learn OpenUSD](https://docs.nvidia.com/learn-openusd/latest/index.html) | NVIDIA's free course path, from core concepts to certification prep |
| [NVIDIA OpenUSD for developers](https://developer.nvidia.com/openusd) | Prebuilt USD downloads, including `usdview` |
| [NVIDIA Omniverse documentation](https://docs.nvidia.com/omniverse/index.html) | Current list of Omniverse libraries, SDKs and legacy tools |
| [Isaac Sim documentation](https://docs.isaacsim.omniverse.nvidia.com/6.2.0/introduction/quickstart_index.html) | The application our lab uses; read the Basics tutorials after this post |

For students in the lab, a reasonable order is to run the four examples above, open each `.usda` file in a text editor, and then open `lab_scene.usda` in Isaac Sim and look at it in the Stage and Layer panels. After that, import a robot from URDF and look at the files Isaac Sim writes. They will look familiar.
