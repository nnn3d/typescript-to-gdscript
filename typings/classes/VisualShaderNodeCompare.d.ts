// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A comparison function for common types within the visual shader graph. */
declare class VisualShaderNodeCompare extends VisualShaderNode {
  /** Extra condition which is applied if {@link type} is set to {@link CTYPE_VECTOR_3D}. */
  condition: _GDNativeEnums.VisualShaderNodeCompare.Condition;
  /** A comparison function. */
  function: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /** The type to be used in the comparison. */
  type: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  set_condition(value: _GDNativeEnums.VisualShaderNodeCompare.Condition): void;
  get_condition(): _GDNativeEnums.VisualShaderNodeCompare.Condition;
  set_function(value: _GDNativeEnums.VisualShaderNodeCompare.Function): void;
  get_function(): _GDNativeEnums.VisualShaderNodeCompare.Function;
  set_comparison_type(value: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType): void;
  get_comparison_type(): _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;

  // enum ComparisonType
  /** A floating-point scalar. */
  static readonly CTYPE_SCALAR: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** An integer scalar. */
  static readonly CTYPE_SCALAR_INT: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** An unsigned integer scalar. */
  static readonly CTYPE_SCALAR_UINT: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** A 2D vector type. */
  static readonly CTYPE_VECTOR_2D: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** A 3D vector type. */
  static readonly CTYPE_VECTOR_3D: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** A 4D vector type. */
  static readonly CTYPE_VECTOR_4D: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** A boolean type. */
  static readonly CTYPE_BOOLEAN: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** A transform (`mat4`) type. */
  static readonly CTYPE_TRANSFORM: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  /** Represents the size of the {@link ComparisonType} enum. */
  static readonly CTYPE_MAX: _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  // enum Function
  /** Comparison for equality (`a == b`). */
  static readonly FUNC_EQUAL: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /** Comparison for inequality (`a != b`). */
  static readonly FUNC_NOT_EQUAL: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /**
   * Comparison for greater than (`a > b`). Cannot be used if {@link type} set to {@link CTYPE_BOOLEAN} or {@link CTYPE_TRANSFORM}.
   */
  static readonly FUNC_GREATER_THAN: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /**
   * Comparison for greater than or equal (`a >= b`). Cannot be used if {@link type} set to {@link CTYPE_BOOLEAN} or {@link CTYPE_TRANSFORM}.
   */
  static readonly FUNC_GREATER_THAN_EQUAL: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /**
   * Comparison for less than (`a < b`). Cannot be used if {@link type} set to {@link CTYPE_BOOLEAN} or {@link CTYPE_TRANSFORM}.
   */
  static readonly FUNC_LESS_THAN: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /**
   * Comparison for less than or equal (`a <= b`). Cannot be used if {@link type} set to {@link CTYPE_BOOLEAN} or {@link CTYPE_TRANSFORM}.
   */
  static readonly FUNC_LESS_THAN_EQUAL: _GDNativeEnums.VisualShaderNodeCompare.Function;
  /** Represents the size of the {@link Function} enum. */
  static readonly FUNC_MAX: _GDNativeEnums.VisualShaderNodeCompare.Function;
  // enum Condition
  /** The result will be `true` if all components in the vector satisfy the comparison condition. */
  static readonly COND_ALL: _GDNativeEnums.VisualShaderNodeCompare.Condition;
  /** The result will be `true` if any component in the vector satisfies the comparison condition. */
  static readonly COND_ANY: _GDNativeEnums.VisualShaderNodeCompare.Condition;
  /** Represents the size of the {@link Condition} enum. */
  static readonly COND_MAX: _GDNativeEnums.VisualShaderNodeCompare.Condition;
  static readonly ComparisonType: typeof _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  static readonly Function: typeof _GDNativeEnums.VisualShaderNodeCompare.Function;
  static readonly Condition: typeof _GDNativeEnums.VisualShaderNodeCompare.Condition;
  static readonly [__native_enum_qualifiers]: Record<"ComparisonType" | "Function" | "Condition" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeCompare extends _GDGetClassStaticProps<typeof VisualShaderNodeCompare> {}

declare namespace VisualShaderNodeCompare {
  export type ComparisonType = _GDNativeEnums.VisualShaderNodeCompare.ComparisonType;
  export type Function = _GDNativeEnums.VisualShaderNodeCompare.Function;
  export type Condition = _GDNativeEnums.VisualShaderNodeCompare.Condition;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeCompare {
  const enum ComparisonType {
    CTYPE_SCALAR = 0,
    CTYPE_SCALAR_INT = 1,
    CTYPE_SCALAR_UINT = 2,
    CTYPE_VECTOR_2D = 3,
    CTYPE_VECTOR_3D = 4,
    CTYPE_VECTOR_4D = 5,
    CTYPE_BOOLEAN = 6,
    CTYPE_TRANSFORM = 7,
    CTYPE_MAX = 8,
  }
  const enum Function {
    FUNC_EQUAL = 0,
    FUNC_NOT_EQUAL = 1,
    FUNC_GREATER_THAN = 2,
    FUNC_GREATER_THAN_EQUAL = 3,
    FUNC_LESS_THAN = 4,
    FUNC_LESS_THAN_EQUAL = 5,
    FUNC_MAX = 6,
  }
  const enum Condition {
    COND_ALL = 0,
    COND_ANY = 1,
    COND_MAX = 2,
  }
}
