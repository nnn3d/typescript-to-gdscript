// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** A base type for the parameters within the visual shader graph. */
declare class VisualShaderNodeParameter extends VisualShaderNode {
  /** The index within 0-15 range, which is used to avoid clashes when shader used on multiple materials. */
  instance_index: int;
  /** Name of the parameter, by which it can be accessed through the {@link ShaderMaterial} properties. */
  parameter_name: string;
  /** Defines the scope of the parameter. */
  qualifier: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  set_instance_index(value: int): void;
  get_instance_index(): int;
  set_parameter_name(value: string | NodePath): void;
  get_parameter_name(): string;
  set_qualifier(value: _GDNativeEnums.VisualShaderNodeParameter.Qualifier): void;
  get_qualifier(): _GDNativeEnums.VisualShaderNodeParameter.Qualifier;

  // enum Qualifier
  /** The parameter will be tied to the {@link ShaderMaterial} using this shader. */
  static readonly QUAL_NONE: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  /** The parameter will use a global value, defined in Project Settings. */
  static readonly QUAL_GLOBAL: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  /** The parameter will be tied to the node with attached {@link ShaderMaterial} using this shader. */
  static readonly QUAL_INSTANCE: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  /**
   * The parameter will be tied to the node with attached {@link ShaderMaterial} using this shader. Enables setting a {@link instance_index} property.
   */
  static readonly QUAL_INSTANCE_INDEX: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  /** Represents the size of the {@link Qualifier} enum. */
  static readonly QUAL_MAX: _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  static readonly Qualifier: typeof _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  static readonly [__native_enum_qualifiers]: Record<"Qualifier" | "PortType" | "DeepDuplicateMode" | "ConnectFlags", true>;
}

declare interface VisualShaderNodeParameter extends _GDGetClassStaticProps<typeof VisualShaderNodeParameter> {}

declare namespace VisualShaderNodeParameter {
  export type Qualifier = _GDNativeEnums.VisualShaderNodeParameter.Qualifier;
  export type PortType = _GDNativeEnums.VisualShaderNode.PortType;
  export type DeepDuplicateMode = _GDNativeEnums.Resource.DeepDuplicateMode;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}

declare namespace _GDNativeEnums.VisualShaderNodeParameter {
  const enum Qualifier {
    QUAL_NONE = 0,
    QUAL_GLOBAL = 1,
    QUAL_INSTANCE = 2,
    QUAL_INSTANCE_INDEX = 3,
    QUAL_MAX = 4,
  }
}
