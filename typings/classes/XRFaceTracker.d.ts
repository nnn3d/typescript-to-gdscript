// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A tracked face. */
declare class XRFaceTracker extends XRTracker {
  /**
   * The array of face blend shape weights with indices corresponding to the {@link BlendShapeEntry} enum.
   */
  blend_shapes: PackedFloat32Array;
  type: XRServer.TrackerType;
  set_blend_shapes(value: PackedFloat32Array | Array<unknown>): void;
  get_blend_shapes(): PackedFloat32Array;

  /** Returns the requested face blend shape weight. */
  get_blend_shape(blend_shape: XRFaceTracker.BlendShapeEntry): float;
  /** Sets a face blend shape weight. */
  set_blend_shape(blend_shape: XRFaceTracker.BlendShapeEntry, weight: float): void;

  // enum BlendShapeEntry
  /** Right eye looks outwards. */
  static readonly FT_EYE_LOOK_OUT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Right eye looks inwards. */
  static readonly FT_EYE_LOOK_IN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Right eye looks upwards. */
  static readonly FT_EYE_LOOK_UP_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Right eye looks downwards. */
  static readonly FT_EYE_LOOK_DOWN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left eye looks outwards. */
  static readonly FT_EYE_LOOK_OUT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Left eye looks inwards. */
  static readonly FT_EYE_LOOK_IN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Left eye looks upwards. */
  static readonly FT_EYE_LOOK_UP_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Left eye looks downwards. */
  static readonly FT_EYE_LOOK_DOWN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Closes the right eyelid. */
  static readonly FT_EYE_CLOSED_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Closes the left eyelid. */
  static readonly FT_EYE_CLOSED_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Squeezes the right eye socket muscles. */
  static readonly FT_EYE_SQUINT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Squeezes the left eye socket muscles. */
  static readonly FT_EYE_SQUINT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right eyelid widens beyond relaxed. */
  static readonly FT_EYE_WIDE_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left eyelid widens beyond relaxed. */
  static readonly FT_EYE_WIDE_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Dilates the right eye pupil. */
  static readonly FT_EYE_DILATION_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Dilates the left eye pupil. */
  static readonly FT_EYE_DILATION_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Constricts the right eye pupil. */
  static readonly FT_EYE_CONSTRICT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Constricts the left eye pupil. */
  static readonly FT_EYE_CONSTRICT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right eyebrow pinches in. */
  static readonly FT_BROW_PINCH_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left eyebrow pinches in. */
  static readonly FT_BROW_PINCH_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Outer right eyebrow pulls down. */
  static readonly FT_BROW_LOWERER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Outer left eyebrow pulls down. */
  static readonly FT_BROW_LOWERER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Inner right eyebrow pulls up. */
  static readonly FT_BROW_INNER_UP_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Inner left eyebrow pulls up. */
  static readonly FT_BROW_INNER_UP_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Outer right eyebrow pulls up. */
  static readonly FT_BROW_OUTER_UP_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Outer left eyebrow pulls up. */
  static readonly FT_BROW_OUTER_UP_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right side face sneers. */
  static readonly FT_NOSE_SNEER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side face sneers. */
  static readonly FT_NOSE_SNEER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right side nose canal dilates. */
  static readonly FT_NASAL_DILATION_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side nose canal dilates. */
  static readonly FT_NASAL_DILATION_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right side nose canal constricts. */
  static readonly FT_NASAL_CONSTRICT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side nose canal constricts. */
  static readonly FT_NASAL_CONSTRICT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Raises the right side cheek. */
  static readonly FT_CHEEK_SQUINT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Raises the left side cheek. */
  static readonly FT_CHEEK_SQUINT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Puffs the right side cheek. */
  static readonly FT_CHEEK_PUFF_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Puffs the left side cheek. */
  static readonly FT_CHEEK_PUFF_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Sucks in the right side cheek. */
  static readonly FT_CHEEK_SUCK_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Sucks in the left side cheek. */
  static readonly FT_CHEEK_SUCK_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Opens jawbone. */
  static readonly FT_JAW_OPEN: XRFaceTracker.BlendShapeEntry;
  /** Closes the mouth. */
  static readonly FT_MOUTH_CLOSED: XRFaceTracker.BlendShapeEntry;
  /** Pushes jawbone right. */
  static readonly FT_JAW_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Pushes jawbone left. */
  static readonly FT_JAW_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Pushes jawbone forward. */
  static readonly FT_JAW_FORWARD: XRFaceTracker.BlendShapeEntry;
  /** Pushes jawbone backward. */
  static readonly FT_JAW_BACKWARD: XRFaceTracker.BlendShapeEntry;
  /** Flexes jaw muscles. */
  static readonly FT_JAW_CLENCH: XRFaceTracker.BlendShapeEntry;
  /** Raises the jawbone. */
  static readonly FT_JAW_MANDIBLE_RAISE: XRFaceTracker.BlendShapeEntry;
  /** Upper right lip part tucks in the mouth. */
  static readonly FT_LIP_SUCK_UPPER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Upper left lip part tucks in the mouth. */
  static readonly FT_LIP_SUCK_UPPER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Lower right lip part tucks in the mouth. */
  static readonly FT_LIP_SUCK_LOWER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Lower left lip part tucks in the mouth. */
  static readonly FT_LIP_SUCK_LOWER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right lip corner folds into the mouth. */
  static readonly FT_LIP_SUCK_CORNER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left lip corner folds into the mouth. */
  static readonly FT_LIP_SUCK_CORNER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Upper right lip part pushes into a funnel. */
  static readonly FT_LIP_FUNNEL_UPPER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Upper left lip part pushes into a funnel. */
  static readonly FT_LIP_FUNNEL_UPPER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Lower right lip part pushes into a funnel. */
  static readonly FT_LIP_FUNNEL_LOWER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Lower left lip part pushes into a funnel. */
  static readonly FT_LIP_FUNNEL_LOWER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Upper right lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_UPPER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Upper left lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_UPPER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Lower right lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_LOWER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Lower left lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_LOWER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Upper right part of the lip pulls up. */
  static readonly FT_MOUTH_UPPER_UP_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Upper left part of the lip pulls up. */
  static readonly FT_MOUTH_UPPER_UP_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Lower right part of the lip pulls up. */
  static readonly FT_MOUTH_LOWER_DOWN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Lower left part of the lip pulls up. */
  static readonly FT_MOUTH_LOWER_DOWN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Upper right lip part pushes in the cheek. */
  static readonly FT_MOUTH_UPPER_DEEPEN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Upper left lip part pushes in the cheek. */
  static readonly FT_MOUTH_UPPER_DEEPEN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Moves upper lip right. */
  static readonly FT_MOUTH_UPPER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Moves upper lip left. */
  static readonly FT_MOUTH_UPPER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Moves lower lip right. */
  static readonly FT_MOUTH_LOWER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Moves lower lip left. */
  static readonly FT_MOUTH_LOWER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right lip corner pulls diagonally up and out. */
  static readonly FT_MOUTH_CORNER_PULL_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left lip corner pulls diagonally up and out. */
  static readonly FT_MOUTH_CORNER_PULL_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right corner lip slants up. */
  static readonly FT_MOUTH_CORNER_SLANT_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left corner lip slants up. */
  static readonly FT_MOUTH_CORNER_SLANT_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right corner lip pulls down. */
  static readonly FT_MOUTH_FROWN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left corner lip pulls down. */
  static readonly FT_MOUTH_FROWN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Mouth corner lip pulls out and down. */
  static readonly FT_MOUTH_STRETCH_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Mouth corner lip pulls out and down. */
  static readonly FT_MOUTH_STRETCH_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right lip corner is pushed backwards. */
  static readonly FT_MOUTH_DIMPLE_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left lip corner is pushed backwards. */
  static readonly FT_MOUTH_DIMPLE_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Raises and slightly pushes out the upper mouth. */
  static readonly FT_MOUTH_RAISER_UPPER: XRFaceTracker.BlendShapeEntry;
  /** Raises and slightly pushes out the lower mouth. */
  static readonly FT_MOUTH_RAISER_LOWER: XRFaceTracker.BlendShapeEntry;
  /** Right side lips press and flatten together vertically. */
  static readonly FT_MOUTH_PRESS_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side lips press and flatten together vertically. */
  static readonly FT_MOUTH_PRESS_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right side lips squeeze together horizontally. */
  static readonly FT_MOUTH_TIGHTENER_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side lips squeeze together horizontally. */
  static readonly FT_MOUTH_TIGHTENER_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Tongue visibly sticks out of the mouth. */
  static readonly FT_TONGUE_OUT: XRFaceTracker.BlendShapeEntry;
  /** Tongue points upwards. */
  static readonly FT_TONGUE_UP: XRFaceTracker.BlendShapeEntry;
  /** Tongue points downwards. */
  static readonly FT_TONGUE_DOWN: XRFaceTracker.BlendShapeEntry;
  /** Tongue points right. */
  static readonly FT_TONGUE_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Tongue points left. */
  static readonly FT_TONGUE_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Sides of the tongue funnel, creating a roll. */
  static readonly FT_TONGUE_ROLL: XRFaceTracker.BlendShapeEntry;
  /** Tongue arches up then down inside the mouth. */
  static readonly FT_TONGUE_BLEND_DOWN: XRFaceTracker.BlendShapeEntry;
  /** Tongue arches down then up inside the mouth. */
  static readonly FT_TONGUE_CURL_UP: XRFaceTracker.BlendShapeEntry;
  /** Tongue squishes together and thickens. */
  static readonly FT_TONGUE_SQUISH: XRFaceTracker.BlendShapeEntry;
  /** Tongue flattens and thins out. */
  static readonly FT_TONGUE_FLAT: XRFaceTracker.BlendShapeEntry;
  /** Tongue tip rotates clockwise, with the rest following gradually. */
  static readonly FT_TONGUE_TWIST_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Tongue tip rotates counter-clockwise, with the rest following gradually. */
  static readonly FT_TONGUE_TWIST_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Inner mouth throat closes. */
  static readonly FT_SOFT_PALATE_CLOSE: XRFaceTracker.BlendShapeEntry;
  /** The Adam's apple visibly swallows. */
  static readonly FT_THROAT_SWALLOW: XRFaceTracker.BlendShapeEntry;
  /** Right side neck visibly flexes. */
  static readonly FT_NECK_FLEX_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side neck visibly flexes. */
  static readonly FT_NECK_FLEX_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Closes both eye lids. */
  static readonly FT_EYE_CLOSED: XRFaceTracker.BlendShapeEntry;
  /** Widens both eye lids. */
  static readonly FT_EYE_WIDE: XRFaceTracker.BlendShapeEntry;
  /** Squints both eye lids. */
  static readonly FT_EYE_SQUINT: XRFaceTracker.BlendShapeEntry;
  /** Dilates both pupils. */
  static readonly FT_EYE_DILATION: XRFaceTracker.BlendShapeEntry;
  /** Constricts both pupils. */
  static readonly FT_EYE_CONSTRICT: XRFaceTracker.BlendShapeEntry;
  /** Pulls the right eyebrow down and in. */
  static readonly FT_BROW_DOWN_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Pulls the left eyebrow down and in. */
  static readonly FT_BROW_DOWN_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Pulls both eyebrows down and in. */
  static readonly FT_BROW_DOWN: XRFaceTracker.BlendShapeEntry;
  /** Right brow appears worried. */
  static readonly FT_BROW_UP_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left brow appears worried. */
  static readonly FT_BROW_UP_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Both brows appear worried. */
  static readonly FT_BROW_UP: XRFaceTracker.BlendShapeEntry;
  /** Entire face sneers. */
  static readonly FT_NOSE_SNEER: XRFaceTracker.BlendShapeEntry;
  /** Both nose canals dilate. */
  static readonly FT_NASAL_DILATION: XRFaceTracker.BlendShapeEntry;
  /** Both nose canals constrict. */
  static readonly FT_NASAL_CONSTRICT: XRFaceTracker.BlendShapeEntry;
  /** Puffs both cheeks. */
  static readonly FT_CHEEK_PUFF: XRFaceTracker.BlendShapeEntry;
  /** Sucks in both cheeks. */
  static readonly FT_CHEEK_SUCK: XRFaceTracker.BlendShapeEntry;
  /** Raises both cheeks. */
  static readonly FT_CHEEK_SQUINT: XRFaceTracker.BlendShapeEntry;
  /** Tucks in the upper lips. */
  static readonly FT_LIP_SUCK_UPPER: XRFaceTracker.BlendShapeEntry;
  /** Tucks in the lower lips. */
  static readonly FT_LIP_SUCK_LOWER: XRFaceTracker.BlendShapeEntry;
  /** Tucks in both lips. */
  static readonly FT_LIP_SUCK: XRFaceTracker.BlendShapeEntry;
  /** Funnels in the upper lips. */
  static readonly FT_LIP_FUNNEL_UPPER: XRFaceTracker.BlendShapeEntry;
  /** Funnels in the lower lips. */
  static readonly FT_LIP_FUNNEL_LOWER: XRFaceTracker.BlendShapeEntry;
  /** Funnels in both lips. */
  static readonly FT_LIP_FUNNEL: XRFaceTracker.BlendShapeEntry;
  /** Upper lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_UPPER: XRFaceTracker.BlendShapeEntry;
  /** Lower lip part pushes outwards. */
  static readonly FT_LIP_PUCKER_LOWER: XRFaceTracker.BlendShapeEntry;
  /** Lips push outwards. */
  static readonly FT_LIP_PUCKER: XRFaceTracker.BlendShapeEntry;
  /** Raises the upper lips. */
  static readonly FT_MOUTH_UPPER_UP: XRFaceTracker.BlendShapeEntry;
  /** Lowers the lower lips. */
  static readonly FT_MOUTH_LOWER_DOWN: XRFaceTracker.BlendShapeEntry;
  /** Mouth opens, revealing teeth. */
  static readonly FT_MOUTH_OPEN: XRFaceTracker.BlendShapeEntry;
  /** Moves mouth right. */
  static readonly FT_MOUTH_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Moves mouth left. */
  static readonly FT_MOUTH_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Right side of the mouth smiles. */
  static readonly FT_MOUTH_SMILE_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side of the mouth smiles. */
  static readonly FT_MOUTH_SMILE_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Mouth expresses a smile. */
  static readonly FT_MOUTH_SMILE: XRFaceTracker.BlendShapeEntry;
  /** Right side of the mouth expresses sadness. */
  static readonly FT_MOUTH_SAD_RIGHT: XRFaceTracker.BlendShapeEntry;
  /** Left side of the mouth expresses sadness. */
  static readonly FT_MOUTH_SAD_LEFT: XRFaceTracker.BlendShapeEntry;
  /** Mouth expresses sadness. */
  static readonly FT_MOUTH_SAD: XRFaceTracker.BlendShapeEntry;
  /** Mouth stretches. */
  static readonly FT_MOUTH_STRETCH: XRFaceTracker.BlendShapeEntry;
  /** Lip corners dimple. */
  static readonly FT_MOUTH_DIMPLE: XRFaceTracker.BlendShapeEntry;
  /** Mouth tightens. */
  static readonly FT_MOUTH_TIGHTENER: XRFaceTracker.BlendShapeEntry;
  /** Mouth presses together. */
  static readonly FT_MOUTH_PRESS: XRFaceTracker.BlendShapeEntry;
  /** Represents the size of the {@link BlendShapeEntry} enum. */
  static readonly FT_MAX: XRFaceTracker.BlendShapeEntry;
  static readonly BlendShapeEntry: typeof _GDNativeEnums.XRFaceTracker.BlendShapeEntry;
  static readonly [__native_enum_qualifiers]: Record<"BlendShapeEntry" | "ConnectFlags", true>;
}

declare interface XRFaceTracker extends _GDGetClassStaticProps<typeof XRFaceTracker> {}

declare namespace XRFaceTracker {
  export type BlendShapeEntry = _GDNativeEnums.XRFaceTracker.BlendShapeEntry;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.XRFaceTracker {
  const enum BlendShapeEntry {
    FT_EYE_LOOK_OUT_RIGHT = 0,
    FT_EYE_LOOK_IN_RIGHT = 1,
    FT_EYE_LOOK_UP_RIGHT = 2,
    FT_EYE_LOOK_DOWN_RIGHT = 3,
    FT_EYE_LOOK_OUT_LEFT = 4,
    FT_EYE_LOOK_IN_LEFT = 5,
    FT_EYE_LOOK_UP_LEFT = 6,
    FT_EYE_LOOK_DOWN_LEFT = 7,
    FT_EYE_CLOSED_RIGHT = 8,
    FT_EYE_CLOSED_LEFT = 9,
    FT_EYE_SQUINT_RIGHT = 10,
    FT_EYE_SQUINT_LEFT = 11,
    FT_EYE_WIDE_RIGHT = 12,
    FT_EYE_WIDE_LEFT = 13,
    FT_EYE_DILATION_RIGHT = 14,
    FT_EYE_DILATION_LEFT = 15,
    FT_EYE_CONSTRICT_RIGHT = 16,
    FT_EYE_CONSTRICT_LEFT = 17,
    FT_BROW_PINCH_RIGHT = 18,
    FT_BROW_PINCH_LEFT = 19,
    FT_BROW_LOWERER_RIGHT = 20,
    FT_BROW_LOWERER_LEFT = 21,
    FT_BROW_INNER_UP_RIGHT = 22,
    FT_BROW_INNER_UP_LEFT = 23,
    FT_BROW_OUTER_UP_RIGHT = 24,
    FT_BROW_OUTER_UP_LEFT = 25,
    FT_NOSE_SNEER_RIGHT = 26,
    FT_NOSE_SNEER_LEFT = 27,
    FT_NASAL_DILATION_RIGHT = 28,
    FT_NASAL_DILATION_LEFT = 29,
    FT_NASAL_CONSTRICT_RIGHT = 30,
    FT_NASAL_CONSTRICT_LEFT = 31,
    FT_CHEEK_SQUINT_RIGHT = 32,
    FT_CHEEK_SQUINT_LEFT = 33,
    FT_CHEEK_PUFF_RIGHT = 34,
    FT_CHEEK_PUFF_LEFT = 35,
    FT_CHEEK_SUCK_RIGHT = 36,
    FT_CHEEK_SUCK_LEFT = 37,
    FT_JAW_OPEN = 38,
    FT_MOUTH_CLOSED = 39,
    FT_JAW_RIGHT = 40,
    FT_JAW_LEFT = 41,
    FT_JAW_FORWARD = 42,
    FT_JAW_BACKWARD = 43,
    FT_JAW_CLENCH = 44,
    FT_JAW_MANDIBLE_RAISE = 45,
    FT_LIP_SUCK_UPPER_RIGHT = 46,
    FT_LIP_SUCK_UPPER_LEFT = 47,
    FT_LIP_SUCK_LOWER_RIGHT = 48,
    FT_LIP_SUCK_LOWER_LEFT = 49,
    FT_LIP_SUCK_CORNER_RIGHT = 50,
    FT_LIP_SUCK_CORNER_LEFT = 51,
    FT_LIP_FUNNEL_UPPER_RIGHT = 52,
    FT_LIP_FUNNEL_UPPER_LEFT = 53,
    FT_LIP_FUNNEL_LOWER_RIGHT = 54,
    FT_LIP_FUNNEL_LOWER_LEFT = 55,
    FT_LIP_PUCKER_UPPER_RIGHT = 56,
    FT_LIP_PUCKER_UPPER_LEFT = 57,
    FT_LIP_PUCKER_LOWER_RIGHT = 58,
    FT_LIP_PUCKER_LOWER_LEFT = 59,
    FT_MOUTH_UPPER_UP_RIGHT = 60,
    FT_MOUTH_UPPER_UP_LEFT = 61,
    FT_MOUTH_LOWER_DOWN_RIGHT = 62,
    FT_MOUTH_LOWER_DOWN_LEFT = 63,
    FT_MOUTH_UPPER_DEEPEN_RIGHT = 64,
    FT_MOUTH_UPPER_DEEPEN_LEFT = 65,
    FT_MOUTH_UPPER_RIGHT = 66,
    FT_MOUTH_UPPER_LEFT = 67,
    FT_MOUTH_LOWER_RIGHT = 68,
    FT_MOUTH_LOWER_LEFT = 69,
    FT_MOUTH_CORNER_PULL_RIGHT = 70,
    FT_MOUTH_CORNER_PULL_LEFT = 71,
    FT_MOUTH_CORNER_SLANT_RIGHT = 72,
    FT_MOUTH_CORNER_SLANT_LEFT = 73,
    FT_MOUTH_FROWN_RIGHT = 74,
    FT_MOUTH_FROWN_LEFT = 75,
    FT_MOUTH_STRETCH_RIGHT = 76,
    FT_MOUTH_STRETCH_LEFT = 77,
    FT_MOUTH_DIMPLE_RIGHT = 78,
    FT_MOUTH_DIMPLE_LEFT = 79,
    FT_MOUTH_RAISER_UPPER = 80,
    FT_MOUTH_RAISER_LOWER = 81,
    FT_MOUTH_PRESS_RIGHT = 82,
    FT_MOUTH_PRESS_LEFT = 83,
    FT_MOUTH_TIGHTENER_RIGHT = 84,
    FT_MOUTH_TIGHTENER_LEFT = 85,
    FT_TONGUE_OUT = 86,
    FT_TONGUE_UP = 87,
    FT_TONGUE_DOWN = 88,
    FT_TONGUE_RIGHT = 89,
    FT_TONGUE_LEFT = 90,
    FT_TONGUE_ROLL = 91,
    FT_TONGUE_BLEND_DOWN = 92,
    FT_TONGUE_CURL_UP = 93,
    FT_TONGUE_SQUISH = 94,
    FT_TONGUE_FLAT = 95,
    FT_TONGUE_TWIST_RIGHT = 96,
    FT_TONGUE_TWIST_LEFT = 97,
    FT_SOFT_PALATE_CLOSE = 98,
    FT_THROAT_SWALLOW = 99,
    FT_NECK_FLEX_RIGHT = 100,
    FT_NECK_FLEX_LEFT = 101,
    FT_EYE_CLOSED = 102,
    FT_EYE_WIDE = 103,
    FT_EYE_SQUINT = 104,
    FT_EYE_DILATION = 105,
    FT_EYE_CONSTRICT = 106,
    FT_BROW_DOWN_RIGHT = 107,
    FT_BROW_DOWN_LEFT = 108,
    FT_BROW_DOWN = 109,
    FT_BROW_UP_RIGHT = 110,
    FT_BROW_UP_LEFT = 111,
    FT_BROW_UP = 112,
    FT_NOSE_SNEER = 113,
    FT_NASAL_DILATION = 114,
    FT_NASAL_CONSTRICT = 115,
    FT_CHEEK_PUFF = 116,
    FT_CHEEK_SUCK = 117,
    FT_CHEEK_SQUINT = 118,
    FT_LIP_SUCK_UPPER = 119,
    FT_LIP_SUCK_LOWER = 120,
    FT_LIP_SUCK = 121,
    FT_LIP_FUNNEL_UPPER = 122,
    FT_LIP_FUNNEL_LOWER = 123,
    FT_LIP_FUNNEL = 124,
    FT_LIP_PUCKER_UPPER = 125,
    FT_LIP_PUCKER_LOWER = 126,
    FT_LIP_PUCKER = 127,
    FT_MOUTH_UPPER_UP = 128,
    FT_MOUTH_LOWER_DOWN = 129,
    FT_MOUTH_OPEN = 130,
    FT_MOUTH_RIGHT = 131,
    FT_MOUTH_LEFT = 132,
    FT_MOUTH_SMILE_RIGHT = 133,
    FT_MOUTH_SMILE_LEFT = 134,
    FT_MOUTH_SMILE = 135,
    FT_MOUTH_SAD_RIGHT = 136,
    FT_MOUTH_SAD_LEFT = 137,
    FT_MOUTH_SAD = 138,
    FT_MOUTH_STRETCH = 139,
    FT_MOUTH_DIMPLE = 140,
    FT_MOUTH_TIGHTENER = 141,
    FT_MOUTH_PRESS = 142,
    FT_MAX = 143,
  }
}
