import bpy, math
from pathlib import Path
root = Path.cwd()
out = root / "public/assets"
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
def material(name, color):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color,1)
    return m
green = material("Pine", (.014,.13,.066))
wood = material("Oak", (.52,.28,.12))
stone = material("Limestone", (.81,.77,.65))
gold = material("Brass", (.93,.62,.2))
def block(pos, size, mat, radius=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    obj = bpy.context.object
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    bevel = obj.modifiers.new("Edges","BEVEL")
    bevel.width = radius
    bevel.segments = 3
block((0,0,-.12),(12,10,.24),stone)
for side in [-1,1]:
    block((0,side*5,2.3),(12,.2,4.6),green)
    for i in range(18):
        for sign in [-1,1]:
            block((sign*(2.65+i*.18),side*4.82,2.3),(.09,.18,4.6),wood)
    for i in range(5):
        block((side*5.85, i*2-4,2.3),(.3,.32,4.6),stone)
    block((side*5.85,0,4.35),(.3,10,.5),stone)
    block((0,side*3,.52),(4,1,1.04),wood,.1)
    block((0,side*3,1.1),(4.15,1.15,.14),stone)
    bpy.ops.object.text_add(location=(0,side*4.84,2.5),rotation=(math.pi/2,0,0 if side==1 else math.pi))
    label=bpy.context.object
    label.data.body="INJ  EXPORTS" if side==1 else "CALCIUM  BOOSTER"
    label.data.align_x='CENTER'
    label.data.size=.48
    label.data.extrude=.02
    label.data.materials.append(gold)
    bpy.ops.object.convert(target='MESH')
    for i in range(-3,4):
        for z,r,h,m in [(1.44,.18,.54,stone),(1.75,.19,.1,green),(1.44,.182,.22,green),(1.32,.183,.02,gold)]:
            bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=h,location=(i*.49,side*3,z))
            bpy.context.object.data.materials.append(m)
for i in range(-10,11):
    block((i*.57,0,4.62),(.22,10,.25),wood)
bpy.ops.export_scene.gltf(filepath=str(out/'showroom.glb'),export_format='GLB')
scene.world=bpy.data.worlds.new("Daylight")
scene.world.color=(.8,.91,1)
bpy.ops.object.light_add(type='SUN',rotation=(.4,.55,.2))
bpy.context.object.data.energy=2
bpy.ops.object.camera_add(location=(0,0,1.6),rotation=(math.pi/2,0,0))
scene.camera=bpy.context.object
scene.render.engine='CYCLES'
scene.camera.data.type='PANO'
scene.camera.data.panorama_type='EQUIRECTANGULAR'
scene.cycles.samples=5
scene.cycles.max_bounces=2
scene.render.resolution_x=3072
scene.render.resolution_y=1536
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='JPEG'
scene.render.filepath=str(out/'showroom.jpg')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'tools/showroom.blend'))
bpy.ops.render.render(write_still=True)
