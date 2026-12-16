// AUTO-GENERATED from Godot class documentation.
// Manual overrides applied from typings-overrides/*.d.ts

/** Exporter for macOS. */
declare class EditorExportPlatformMacOS extends EditorExportPlatform {
  /**
   * Additional data added to the root `<dict>` section of the Info.plist (https://developer.apple.com/documentation/bundleresources/information_property_list) file. The value should be an XML section with pairs of key-value elements, e.g.:
   */
  'application/additional_plist_content': string;
  /** Application category for the App Store. */
  'application/app_category': string;
  /**
   * Unique application identifier in a reverse-DNS format, can only contain alphanumeric characters (`A-Z`, `a-z`, and `0-9`), hyphens (`-`), and periods (`.`).
   */
  'application/bundle_identifier': string;
  /** Copyright notice for the bundle visible to the user (in English). */
  'application/copyright': string;
  /** Copyright notice for the bundle visible to the user (localized). */
  'application/copyright_localized': Dictionary;
  /**
   * If set to `1`, ANGLE libraries are exported with the exported application. If set to `0`, ANGLE libraries are exported only if {@link ProjectSettings.rendering/gl_compatibility/driver} is set to `"opengl3_angle"`.
   */
  'application/export_angle': int;
  /**
   * Application icon file. If left empty, it will fall back to {@link ProjectSettings.application/config/macos_native_icon}, and then to {@link ProjectSettings.application/config/icon}.
   */
  'application/icon': string;
  /** Interpolation method used to resize application icon. */
  'application/icon_interpolation': int;
  /**
   * macOS 26 Liquid Glass icon source file. Use Icon Composer (https://developer.apple.com/icon-composer/) to create Liquid Glass icons.
   * **Note:** Supported when exporting from macOS only, Xcode 26+ required.
   * **Note:** Liquid Glass icons are supported on macOS 26 only, use {@link application/icon} to set the icon for older macOS versions.
   */
  'application/liquid_glass_icon': string;
  /**
   * Minimum version of macOS required for this application to run on Apple Silicon Macs, in the `major.minor.patch` or `major.minor` format, can only contain numeric characters (`0-9`) and periods (`.`).
   */
  'application/min_macos_version_arm64': string;
  /**
   * Minimum version of macOS required for this application to run on Intel Macs, in the `major.minor.patch` or `major.minor` format, can only contain numeric characters (`0-9`) and periods (`.`).
   */
  'application/min_macos_version_x86_64': string;
  /**
   * Application version visible to the user. Can only contain numeric characters (`0-9`) and periods (`.`). Falls back to {@link ProjectSettings.application/config/version} if left empty.
   * **Note:** This value is used for the *Identity > Version* value in the generated Xcode project.
   */
  'application/short_version': string;
  /** A four-character creator code that is specific to the bundle. Optional. */
  'application/signature': string;
  /**
   * Machine-readable application version in the `major.minor.patch` format. Can only contain numeric characters (`0-9`) and periods (`.`). This must be incremented with every new release pushed to the App Store. Falls back to {@link ProjectSettings.application/config/version} if left empty.
   * **Note:** This value is used for the *Identity > Build* value in the generated Xcode project.
   */
  'application/version': string;
  /**
   * Application executable architecture.
   * Supported architectures: `x86_64`, `arm64`, and `universal` (`x86_64 + arm64`).
   * Official export templates include `universal` binaries only.
   */
  'binary_format/architecture': string;
  /**
   * Apple Team ID, unique 10-character string. To locate your Team ID check the "Membership details" section in your Apple developer account dashboard, or "Organizational Unit" of your code signing certificate. See Locate your Team ID (https://developer.apple.com/help/account/manage-your-team/locate-your-team-id).
   */
  'codesign/apple_team_id': string;
  /**
   * PKCS #12 certificate file used to sign `.app` bundle.
   * Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_CERTIFICATE_FILE`.
   */
  'codesign/certificate_file': string;
  /**
   * Password for the certificate file used to sign `.app` bundle.
   * Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_CERTIFICATE_PASSWORD`.
   */
  'codesign/certificate_password': string;
  /** Tool to use for code signing. */
  'codesign/codesign': int;
  /** Array of the additional command line arguments passed to the code signing tool. */
  'codesign/custom_options': PackedStringArray;
  /**
   * Additional data added to the root `<dict>` section of the .entitlements (https://developer.apple.com/documentation/bundleresources/entitlements) file. The value should be an XML section with pairs of key-value elements, for example:
   */
  'codesign/entitlements/additional': string;
  /**
   * Enable to allow access to contacts in the user's address book, if it's enabled you should also provide a usage message in the {@link privacy/address_book_usage_description} option. See com.apple.security.personal-information.addressbook (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_addressbook).
   */
  'codesign/entitlements/address_book': boolean;
  /**
   * Allows app to use dynamic linker environment variables to inject code. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See com.apple.security.cs.allow-dyld-environment-variables (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-dyld-environment-variables).
   */
  'codesign/entitlements/allow_dyld_environment_variables': boolean;
  /**
   * Allows creating writable and executable memory for JIT code. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See com.apple.security.cs.allow-jit (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-jit).
   */
  'codesign/entitlements/allow_jit_code_execution': boolean;
  /**
   * Allows creating writable and executable memory without JIT restrictions. If you are using add-ons with dynamic or self-modifying native code, enable them according to the add-on documentation. See com.apple.security.cs.allow-unsigned-executable-memory (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_allow-unsigned-executable-memory).
   */
  'codesign/entitlements/allow_unsigned_executable_memory': boolean;
  /**
   * Enable to allow app to interact with Bluetooth devices. This entitlement is required to use wireless controllers. See com.apple.security.device.bluetooth (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_bluetooth).
   */
  'codesign/entitlements/app_sandbox/device_bluetooth': boolean;
  /**
   * Enable to allow app to interact with USB devices. This entitlement is required to use wired controllers. See com.apple.security.device.usb (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_usb).
   */
  'codesign/entitlements/app_sandbox/device_usb': boolean;
  /**
   * Enables App Sandbox. The App Sandbox restricts access to user data, networking, and devices. Sandboxed apps can't access most of the file system, can't use custom file dialogs and execute binaries outside the .app bundle. See App Sandbox (https://developer.apple.com/documentation/security/app_sandbox).
   * **Note:** To distribute an app through the App Store, you must enable the App Sandbox.
   */
  'codesign/entitlements/app_sandbox/enabled': boolean;
  /**
   * Allows read or write access to the user's "Downloads" folder. See com.apple.security.files.downloads.read-write (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_files_downloads_read-write).
   */
  'codesign/entitlements/app_sandbox/files_downloads': int;
  /**
   * Allows read or write access to the user's "Movies" folder. See com.apple.security.files.movies.read-write (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_movies_read-write).
   */
  'codesign/entitlements/app_sandbox/files_movies': int;
  /**
   * Allows read or write access to the user's "Music" folder. See com.apple.security.files.music.read-write (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_music_read-write).
   */
  'codesign/entitlements/app_sandbox/files_music': int;
  /**
   * Allows read or write access to the user's "Pictures" folder. See com.apple.security.files.pictures.read-write (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_assets_pictures_read-write).
   */
  'codesign/entitlements/app_sandbox/files_pictures': int;
  /**
   * Allows read or write access to the locations the user has selected using a native file dialog. See com.apple.security.files.user-selected.read-write (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_files_user-selected_read-write).
   */
  'codesign/entitlements/app_sandbox/files_user_selected': int;
  /**
   * List of helper executables to be embedded in the app bundle. Sandboxed apps are limited to execute only these executables. See Embedding a command-line tool in a sandboxed app (https://developer.apple.com/documentation/xcode/embedding-a-helper-tool-in-a-sandboxed-app).
   */
  'codesign/entitlements/app_sandbox/helper_executables': Array<unknown>;
  /**
   * Enable to allow app to establish outgoing network connections. See com.apple.security.network.client (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_network_client).
   */
  'codesign/entitlements/app_sandbox/network_client': boolean;
  /**
   * Enable to allow app to listen for incoming network connections. See com.apple.security.network.server (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_network_server).
   */
  'codesign/entitlements/app_sandbox/network_server': boolean;
  /**
   * Enable to allow app to send Apple events to other apps. See com.apple.security.automation.apple-events (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_automation_apple-events).
   */
  'codesign/entitlements/apple_events': boolean;
  /**
   * Enable if you need to use the microphone or other audio input sources, if it's enabled you should also provide a usage message in the {@link privacy/microphone_usage_description} option. See com.apple.security.device.audio-input (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_audio-input).
   */
  'codesign/entitlements/audio_input': boolean;
  /**
   * Enable to allow access to the user's calendar, if it's enabled you should also provide a usage message in the {@link privacy/calendar_usage_description} option. See com.apple.security.personal-information.calendars (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_calendars).
   */
  'codesign/entitlements/calendars': boolean;
  /**
   * Enable if you need to use the camera, if it's enabled you should also provide a usage message in the {@link privacy/camera_usage_description} option. See com.apple.security.device.camera (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_device_camera).
   */
  'codesign/entitlements/camera': boolean;
  /**
   * Custom entitlements `.plist` file, if specified the rest of the entitlements in the export config are ignored.
   */
  'codesign/entitlements/custom_file': string;
  /**
   * You can temporarily enable this entitlement to use native debugger (GDB, LLDB) with the exported app. This entitlement should be disabled for production export. See Embedding a command-line tool in a sandboxed app (https://developer.apple.com/documentation/xcode/embedding-a-helper-tool-in-a-sandboxed-app).
   */
  'codesign/entitlements/debugging': boolean;
  /**
   * Allows app to load arbitrary libraries and frameworks (not signed with the same Team ID as the main executable or by Apple). Enable it if you are using GDExtension add-ons or ad-hoc signing, or want to support user-provided external add-ons. See com.apple.security.cs.disable-library-validation (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_cs_disable-library-validation).
   */
  'codesign/entitlements/disable_library_validation': boolean;
  /**
   * Enable if you need to use location information from Location Services, if it's enabled you should also provide a usage message in the {@link privacy/location_usage_description} option. See com.apple.security.personal-information.location (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_location).
   */
  'codesign/entitlements/location': boolean;
  /**
   * Enable to allow access to the user's Photos library, if it's enabled you should also provide a usage message in the {@link privacy/photos_library_usage_description} option. See com.apple.security.personal-information.photos-library (https://developer.apple.com/documentation/bundleresources/entitlements/com_apple_security_personal-information_photos-library).
   */
  'codesign/entitlements/photos_library': boolean;
  /** The "Full Name", "Common Name", or SHA-1 hash of the signing identity used to sign `.app` bundle. */
  'codesign/identity': string;
  /**
   * The "Full Name", "Common Name", or SHA-1 hash of the signing identity used to sign `.pkg` installer package for App Store distribution, use `3rd Party Mac Developer Installer: Name.` identity.
   */
  'codesign/installer_identity': string;
  /**
   * Provisioning profile file downloaded from Apple developer account dashboard. See Edit, download, or delete provisioning profiles (https://developer.apple.com/help/account/manage-profiles/edit-download-or-delete-profiles).
   * Can be overridden with the environment variable `GODOT_MACOS_CODESIGN_PROVISIONING_PROFILE`.
   */
  'codesign/provisioning_profile': string;
  /** Path to the custom export template. If left empty, default template is used. */
  'custom_template/debug': string;
  /** Path to the custom export template. If left empty, default template is used. */
  'custom_template/release': string;
  /**
   * If enabled, a wrapper that can be used to run the application with console output is created alongside the exported application.
   */
  'debug/export_console_wrapper': int;
  /**
   * If `true`, a debug symbol bundle (`.dSYM`) is exported alongside the main executable.
   * **Note:** This requires a separate debug symbols bundle. This bundle must have the same name as the export template archive and an additional `.dSYM` extension, and must be present in the same directory as the export template binary, or in a ZIP archive with a `.dSYM.zip` extension.
   * **Note:** If debug symbols are embedded in the export template binary, they will remain embedded in the exported project binary regardless of this option, so it should be disabled in that case.
   */
  'debug/export_debug_symbols': int;
  /**
   * If `true`, the application is rendered at native display resolution, otherwise it is always rendered at loDPI resolution and upscaled by OS when required.
   */
  'display/high_res': boolean;
  /** Application distribution target. */
  'export/distribution_type': int;
  /**
   * Apple App Store Connect API issuer key file.
   * Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_KEY`.
   */
  'notarization/api_key': string;
  /**
   * Apple App Store Connect API issuer key ID.
   * Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_KEY_ID`.
   */
  'notarization/api_key_id': string;
  /**
   * Apple App Store Connect API issuer UUID.
   * Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_API_UUID`.
   */
  'notarization/api_uuid': string;
  /**
   * Apple ID account name (email address).
   * Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_APPLE_ID_NAME`.
   */
  'notarization/apple_id_name': string;
  /**
   * Apple ID app-specific password.
   * Can be overridden with the environment variable `GODOT_MACOS_NOTARIZATION_APPLE_ID_PASSWORD`.
   */
  'notarization/apple_id_password': string;
  /** Tool to use for notarization. */
  'notarization/notarization': int;
  /** A message displayed when requesting access to the user's contacts (in English). */
  'privacy/address_book_usage_description': string;
  /** A message displayed when requesting access to the user's contacts (localized). */
  'privacy/address_book_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's calendar data (in English). */
  'privacy/calendar_usage_description': string;
  /** A message displayed when requesting access to the user's calendar data (localized). */
  'privacy/calendar_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the device's camera (in English). */
  'privacy/camera_usage_description': string;
  /** A message displayed when requesting access to the device's camera (localized). */
  'privacy/camera_usage_description_localized': Dictionary;
  /** Indicates whether your app collects advertising data. */
  'privacy/collected_data/advertising_data/collected': boolean;
  /**
   * The reasons your app collects advertising data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/advertising_data/collection_purposes': int;
  /** Indicates whether your app links advertising data to the user's identity. */
  'privacy/collected_data/advertising_data/linked_to_user': boolean;
  /** Indicates whether your app uses advertising data for tracking. */
  'privacy/collected_data/advertising_data/used_for_tracking': boolean;
  /** Indicates whether your app collects audio data. */
  'privacy/collected_data/audio_data/collected': boolean;
  /**
   * The reasons your app collects audio data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/audio_data/collection_purposes': int;
  /** Indicates whether your app links audio data to the user's identity. */
  'privacy/collected_data/audio_data/linked_to_user': boolean;
  /** Indicates whether your app uses audio data for tracking. */
  'privacy/collected_data/audio_data/used_for_tracking': boolean;
  /** Indicates whether your app collects browsing history. */
  'privacy/collected_data/browsing_history/collected': boolean;
  /**
   * The reasons your app collects browsing history. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/browsing_history/collection_purposes': int;
  /** Indicates whether your app links browsing history to the user's identity. */
  'privacy/collected_data/browsing_history/linked_to_user': boolean;
  /** Indicates whether your app uses browsing history for tracking. */
  'privacy/collected_data/browsing_history/used_for_tracking': boolean;
  /** Indicates whether your app collects coarse location data. */
  'privacy/collected_data/coarse_location/collected': boolean;
  /**
   * The reasons your app collects coarse location data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/coarse_location/collection_purposes': int;
  /** Indicates whether your app links coarse location data to the user's identity. */
  'privacy/collected_data/coarse_location/linked_to_user': boolean;
  /** Indicates whether your app uses coarse location data for tracking. */
  'privacy/collected_data/coarse_location/used_for_tracking': boolean;
  /** Indicates whether your app collects contacts. */
  'privacy/collected_data/contacts/collected': boolean;
  /**
   * The reasons your app collects contacts. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/contacts/collection_purposes': int;
  /** Indicates whether your app links contacts to the user's identity. */
  'privacy/collected_data/contacts/linked_to_user': boolean;
  /** Indicates whether your app uses contacts for tracking. */
  'privacy/collected_data/contacts/used_for_tracking': boolean;
  /** Indicates whether your app collects crash data. */
  'privacy/collected_data/crash_data/collected': boolean;
  /**
   * The reasons your app collects crash data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/crash_data/collection_purposes': int;
  /** Indicates whether your app links crash data to the user's identity. */
  'privacy/collected_data/crash_data/linked_to_user': boolean;
  /** Indicates whether your app uses crash data for tracking. */
  'privacy/collected_data/crash_data/used_for_tracking': boolean;
  /** Indicates whether your app collects credit information. */
  'privacy/collected_data/credit_info/collected': boolean;
  /**
   * The reasons your app collects credit information. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/credit_info/collection_purposes': int;
  /** Indicates whether your app links credit information to the user's identity. */
  'privacy/collected_data/credit_info/linked_to_user': boolean;
  /** Indicates whether your app uses credit information for tracking. */
  'privacy/collected_data/credit_info/used_for_tracking': boolean;
  /** Indicates whether your app collects customer support data. */
  'privacy/collected_data/customer_support/collected': boolean;
  /**
   * The reasons your app collects customer support data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/customer_support/collection_purposes': int;
  /** Indicates whether your app links customer support data to the user's identity. */
  'privacy/collected_data/customer_support/linked_to_user': boolean;
  /** Indicates whether your app uses customer support data for tracking. */
  'privacy/collected_data/customer_support/used_for_tracking': boolean;
  /** Indicates whether your app collects device IDs. */
  'privacy/collected_data/device_id/collected': boolean;
  /**
   * The reasons your app collects device IDs. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/device_id/collection_purposes': int;
  /** Indicates whether your app links device IDs to the user's identity. */
  'privacy/collected_data/device_id/linked_to_user': boolean;
  /** Indicates whether your app uses device IDs for tracking. */
  'privacy/collected_data/device_id/used_for_tracking': boolean;
  /** Indicates whether your app collects email addresses. */
  'privacy/collected_data/email_address/collected': boolean;
  /**
   * The reasons your app collects email addresses. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/email_address/collection_purposes': int;
  /** Indicates whether your app links email addresses to the user's identity. */
  'privacy/collected_data/email_address/linked_to_user': boolean;
  /** Indicates whether your app uses email addresses for tracking. */
  'privacy/collected_data/email_address/used_for_tracking': boolean;
  /** Indicates whether your app collects emails or text messages. */
  'privacy/collected_data/emails_or_text_messages/collected': boolean;
  /**
   * The reasons your app collects emails or text messages. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/emails_or_text_messages/collection_purposes': int;
  /** Indicates whether your app links emails or text messages to the user's identity. */
  'privacy/collected_data/emails_or_text_messages/linked_to_user': boolean;
  /** Indicates whether your app uses emails or text messages for tracking. */
  'privacy/collected_data/emails_or_text_messages/used_for_tracking': boolean;
  /** Indicates whether your app collects environment scanning data. */
  'privacy/collected_data/environment_scanning/collected': boolean;
  /**
   * The reasons your app collects environment scanning data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/environment_scanning/collection_purposes': int;
  /** Indicates whether your app links environment scanning data to the user's identity. */
  'privacy/collected_data/environment_scanning/linked_to_user': boolean;
  /** Indicates whether your app uses environment scanning data for tracking. */
  'privacy/collected_data/environment_scanning/used_for_tracking': boolean;
  /** Indicates whether your app collects fitness and exercise data. */
  'privacy/collected_data/fitness/collected': boolean;
  /**
   * The reasons your app collects fitness and exercise data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/fitness/collection_purposes': int;
  /** Indicates whether your app links fitness and exercise data to the user's identity. */
  'privacy/collected_data/fitness/linked_to_user': boolean;
  /** Indicates whether your app uses fitness and exercise data for tracking. */
  'privacy/collected_data/fitness/used_for_tracking': boolean;
  /** Indicates whether your app collects gameplay content. */
  'privacy/collected_data/gameplay_content/collected': boolean;
  /**
   * The reasons your app collects gameplay content. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/gameplay_content/collection_purposes': int;
  /** Indicates whether your app links gameplay content to the user's identity. */
  'privacy/collected_data/gameplay_content/linked_to_user': boolean;
  /** Indicates whether your app uses gameplay content for tracking. */
  'privacy/collected_data/gameplay_content/used_for_tracking': boolean;
  /** Indicates whether your app collects user's hand structure and hand movements. */
  'privacy/collected_data/hands/collected': boolean;
  /**
   * The reasons your app collects user's hand structure and hand movements. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/hands/collection_purposes': int;
  /** Indicates whether your app links user's hand structure and hand movements to the user's identity. */
  'privacy/collected_data/hands/linked_to_user': boolean;
  /** Indicates whether your app uses user's hand structure and hand movements for tracking. */
  'privacy/collected_data/hands/used_for_tracking': boolean;
  /** Indicates whether your app collects user's head movement. */
  'privacy/collected_data/head/collected': boolean;
  /**
   * The reasons your app collects user's head movement. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/head/collection_purposes': int;
  /** Indicates whether your app links user's head movement to the user's identity. */
  'privacy/collected_data/head/linked_to_user': boolean;
  /** Indicates whether your app uses user's head movement for tracking. */
  'privacy/collected_data/head/used_for_tracking': boolean;
  /** Indicates whether your app collects health and medical data. */
  'privacy/collected_data/health/collected': boolean;
  /**
   * The reasons your app collects health and medical data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/health/collection_purposes': int;
  /** Indicates whether your app links health and medical data to the user's identity. */
  'privacy/collected_data/health/linked_to_user': boolean;
  /** Indicates whether your app uses health and medical data for tracking. */
  'privacy/collected_data/health/used_for_tracking': boolean;
  /** Indicates whether your app collects user's name. */
  'privacy/collected_data/name/collected': boolean;
  /**
   * The reasons your app collects user's name. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/name/collection_purposes': int;
  /** Indicates whether your app links user's name to the user's identity. */
  'privacy/collected_data/name/linked_to_user': boolean;
  /** Indicates whether your app uses user's name for tracking. */
  'privacy/collected_data/name/used_for_tracking': boolean;
  /** Indicates whether your app collects any other contact information. */
  'privacy/collected_data/other_contact_info/collected': boolean;
  /**
   * The reasons your app collects any other contact information. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_contact_info/collection_purposes': int;
  /** Indicates whether your app links any other contact information to the user's identity. */
  'privacy/collected_data/other_contact_info/linked_to_user': boolean;
  /** Indicates whether your app uses any other contact information for tracking. */
  'privacy/collected_data/other_contact_info/used_for_tracking': boolean;
  /** Indicates whether your app collects any other data. */
  'privacy/collected_data/other_data_types/collected': boolean;
  /**
   * The reasons your app collects any other data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_data_types/collection_purposes': int;
  /** Indicates whether your app links any other data to the user's identity. */
  'privacy/collected_data/other_data_types/linked_to_user': boolean;
  /** Indicates whether your app uses any other data for tracking. */
  'privacy/collected_data/other_data_types/used_for_tracking': boolean;
  /** Indicates whether your app collects any other diagnostic data. */
  'privacy/collected_data/other_diagnostic_data/collected': boolean;
  /**
   * The reasons your app collects any other diagnostic data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_diagnostic_data/collection_purposes': int;
  /** Indicates whether your app links any other diagnostic data to the user's identity. */
  'privacy/collected_data/other_diagnostic_data/linked_to_user': boolean;
  /** Indicates whether your app uses any other diagnostic data for tracking. */
  'privacy/collected_data/other_diagnostic_data/used_for_tracking': boolean;
  /** Indicates whether your app collects any other financial information. */
  'privacy/collected_data/other_financial_info/collected': boolean;
  /**
   * The reasons your app collects any other financial information. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_financial_info/collection_purposes': int;
  /** Indicates whether your app links any other financial information to the user's identity. */
  'privacy/collected_data/other_financial_info/linked_to_user': boolean;
  /** Indicates whether your app uses any other financial information for tracking. */
  'privacy/collected_data/other_financial_info/used_for_tracking': boolean;
  /** Indicates whether your app collects any other usage data. */
  'privacy/collected_data/other_usage_data/collected': boolean;
  /**
   * The reasons your app collects any other usage data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_usage_data/collection_purposes': int;
  /** Indicates whether your app links any other usage data to the user's identity. */
  'privacy/collected_data/other_usage_data/linked_to_user': boolean;
  /** Indicates whether your app uses any other usage data for tracking. */
  'privacy/collected_data/other_usage_data/used_for_tracking': boolean;
  /** Indicates whether your app collects any other user generated content. */
  'privacy/collected_data/other_user_content/collected': boolean;
  /**
   * The reasons your app collects any other user generated content. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/other_user_content/collection_purposes': int;
  /** Indicates whether your app links any other user generated content to the user's identity. */
  'privacy/collected_data/other_user_content/linked_to_user': boolean;
  /** Indicates whether your app uses any other user generated content for tracking. */
  'privacy/collected_data/other_user_content/used_for_tracking': boolean;
  /** Indicates whether your app collects payment information. */
  'privacy/collected_data/payment_info/collected': boolean;
  /**
   * The reasons your app collects payment information. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/payment_info/collection_purposes': int;
  /** Indicates whether your app links payment information to the user's identity. */
  'privacy/collected_data/payment_info/linked_to_user': boolean;
  /** Indicates whether your app uses payment information for tracking. */
  'privacy/collected_data/payment_info/used_for_tracking': boolean;
  /** Indicates whether your app collects performance data. */
  'privacy/collected_data/performance_data/collected': boolean;
  /**
   * The reasons your app collects performance data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/performance_data/collection_purposes': int;
  /** Indicates whether your app links performance data to the user's identity. */
  'privacy/collected_data/performance_data/linked_to_user': boolean;
  /** Indicates whether your app uses performance data for tracking. */
  'privacy/collected_data/performance_data/used_for_tracking': boolean;
  /** Indicates whether your app collects phone numbers. */
  'privacy/collected_data/phone_number/collected': boolean;
  /**
   * The reasons your app collects phone numbers. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/phone_number/collection_purposes': int;
  /** Indicates whether your app links phone numbers to the user's identity. */
  'privacy/collected_data/phone_number/linked_to_user': boolean;
  /** Indicates whether your app uses phone numbers for tracking. */
  'privacy/collected_data/phone_number/used_for_tracking': boolean;
  /** Indicates whether your app collects photos or videos. */
  'privacy/collected_data/photos_or_videos/collected': boolean;
  /**
   * The reasons your app collects photos or videos. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/photos_or_videos/collection_purposes': int;
  /** Indicates whether your app links photos or videos to the user's identity. */
  'privacy/collected_data/photos_or_videos/linked_to_user': boolean;
  /** Indicates whether your app uses photos or videos for tracking. */
  'privacy/collected_data/photos_or_videos/used_for_tracking': boolean;
  /** Indicates whether your app collects physical address. */
  'privacy/collected_data/physical_address/collected': boolean;
  /**
   * The reasons your app collects physical addresses. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/physical_address/collection_purposes': int;
  /** Indicates whether your app links physical addresses to the user's identity. */
  'privacy/collected_data/physical_address/linked_to_user': boolean;
  /** Indicates whether your app uses physical addresses for tracking. */
  'privacy/collected_data/physical_address/used_for_tracking': boolean;
  /** Indicates whether your app collects precise location data. */
  'privacy/collected_data/precise_location/collected': boolean;
  /**
   * The reasons your app collects precise location data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/precise_location/collection_purposes': int;
  /** Indicates whether your app links precise location data to the user's identity. */
  'privacy/collected_data/precise_location/linked_to_user': boolean;
  /** Indicates whether your app uses precise location data for tracking. */
  'privacy/collected_data/precise_location/used_for_tracking': boolean;
  /** Indicates whether your app collects product interaction data. */
  'privacy/collected_data/product_interaction/collected': boolean;
  /**
   * The reasons your app collects product interaction data. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/product_interaction/collection_purposes': int;
  /** Indicates whether your app links product interaction data to the user's identity. */
  'privacy/collected_data/product_interaction/linked_to_user': boolean;
  /** Indicates whether your app uses product interaction data for tracking. */
  'privacy/collected_data/product_interaction/used_for_tracking': boolean;
  /** Indicates whether your app collects purchase history. */
  'privacy/collected_data/purchase_history/collected': boolean;
  /**
   * The reasons your app collects purchase history. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/purchase_history/collection_purposes': int;
  /** Indicates whether your app links purchase history to the user's identity. */
  'privacy/collected_data/purchase_history/linked_to_user': boolean;
  /** Indicates whether your app uses purchase history for tracking. */
  'privacy/collected_data/purchase_history/used_for_tracking': boolean;
  /** Indicates whether your app collects search history. */
  'privacy/collected_data/search_history/collected': boolean;
  /**
   * The reasons your app collects search history. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/search_history/collection_purposes': int;
  /** Indicates whether your app links search history to the user's identity. */
  'privacy/collected_data/search_history/linked_to_user': boolean;
  /** Indicates whether your app uses search history for tracking. */
  'privacy/collected_data/search_history/used_for_tracking': boolean;
  /** Indicates whether your app collects sensitive user information. */
  'privacy/collected_data/sensitive_info/collected': boolean;
  /**
   * The reasons your app collects sensitive user information. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/sensitive_info/collection_purposes': int;
  /** Indicates whether your app links sensitive user information to the user's identity. */
  'privacy/collected_data/sensitive_info/linked_to_user': boolean;
  /** Indicates whether your app uses sensitive user information for tracking. */
  'privacy/collected_data/sensitive_info/used_for_tracking': boolean;
  /** Indicates whether your app collects user IDs. */
  'privacy/collected_data/user_id/collected': boolean;
  /**
   * The reasons your app collects user IDs. See Describing data use in privacy manifests (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_data_use_in_privacy_manifests).
   */
  'privacy/collected_data/user_id/collection_purposes': int;
  /** Indicates whether your app links user IDs to the user's identity. */
  'privacy/collected_data/user_id/linked_to_user': boolean;
  /** Indicates whether your app uses user IDs for tracking. */
  'privacy/collected_data/user_id/used_for_tracking': boolean;
  /** A message displayed when requesting access to the user's "Desktop" folder (in English). */
  'privacy/desktop_folder_usage_description': string;
  /** A message displayed when requesting access to the user's "Desktop" folder (localized). */
  'privacy/desktop_folder_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's "Documents" folder (in English). */
  'privacy/documents_folder_usage_description': string;
  /** A message displayed when requesting access to the user's "Documents" folder (localized). */
  'privacy/documents_folder_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's "Downloads" folder (in English). */
  'privacy/downloads_folder_usage_description': string;
  /** A message displayed when requesting access to the user's "Downloads" folder (localized). */
  'privacy/downloads_folder_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's location information (in English). */
  'privacy/location_usage_description': string;
  /** A message displayed when requesting access to the user's location information (localized). */
  'privacy/location_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the device's microphone (in English). */
  'privacy/microphone_usage_description': string;
  /** A message displayed when requesting access to the device's microphone (localized). */
  'privacy/microphone_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's network drives (in English). */
  'privacy/network_volumes_usage_description': string;
  /** A message displayed when requesting access to the user's network drives (localized). */
  'privacy/network_volumes_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's photo library (in English). */
  'privacy/photos_library_usage_description': string;
  /** A message displayed when requesting access to the user's photo library (localized). */
  'privacy/photos_library_usage_description_localized': Dictionary;
  /** A message displayed when requesting access to the user's removable drives (in English). */
  'privacy/removable_volumes_usage_description': string;
  /** A message displayed when requesting access to the user's removable drives (localized). */
  'privacy/removable_volumes_usage_description_localized': Dictionary;
  /**
   * The list of internet domains your app connects to that engage in tracking. See Privacy manifest files (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).
   */
  'privacy/tracking_domains': PackedStringArray;
  /**
   * Indicates whether your app uses data for tracking. See Privacy manifest files (https://developer.apple.com/documentation/bundleresources/privacy_manifest_files).
   */
  'privacy/tracking_enabled': boolean;
  /**
   * If `true`, shaders will be compiled and embedded in the application. This option is only supported when using the Forward+ or Mobile renderers.
   * **Note:** When exporting as a dedicated server, the shader baker is always disabled since no rendering is performed.
   */
  'shader_baker/enabled': boolean;
  /**
   * Script code to execute on the remote host when app is finished.
   * The following variables can be used in the script:
   * - `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.
   * - `{archive_name}` - Name of the ZIP containing uploaded application.
   * - `{exe_name}` - Name of application executable.
   * - `{cmd_args}` - Array of the command line argument for the application.
   */
  'ssh_remote_deploy/cleanup_script': string;
  /** Enables remote deploy using SSH/SCP. */
  'ssh_remote_deploy/enabled': boolean;
  /** Array of the additional command line arguments passed to the SCP. */
  'ssh_remote_deploy/extra_args_scp': string;
  /** Array of the additional command line arguments passed to the SSH. */
  'ssh_remote_deploy/extra_args_ssh': string;
  /** Remote host SSH user name and address, in `user@address` format. */
  'ssh_remote_deploy/host': string;
  /** Remote host SSH port number. */
  'ssh_remote_deploy/port': string;
  /**
   * Script code to execute on the remote host when running the app.
   * The following variables can be used in the script:
   * - `{temp_dir}` - Path of temporary folder on the remote, used to upload app and scripts to.
   * - `{archive_name}` - Name of the ZIP containing uploaded application.
   * - `{exe_name}` - Name of application executable.
   * - `{cmd_args}` - Array of the command line argument for the application.
   */
  'ssh_remote_deploy/run_script': string;
  /** macOS build number used to build application executable. */
  'xcode/platform_build': string;
  /** macOS SDK build number used to build application executable. */
  'xcode/sdk_build': string;
  /** macOS SDK name used to build application executable. */
  'xcode/sdk_name': string;
  /** macOS SDK version used to build application executable in the `major.minor` format. */
  'xcode/sdk_version': string;
  /** Xcode build number used to build application executable. */
  'xcode/xcode_build': string;
  /** Xcode version used to build application executable. */
  'xcode/xcode_version': string;
}

declare namespace EditorExportPlatformMacOS {
  export type ExportMessageType = _GDNativeEnums.EditorExportPlatform.ExportMessageType;
  export type DebugFlags = _GDNativeEnums.EditorExportPlatform.DebugFlags;
  export type ConnectFlags = _GDNativeEnums.Object.ConnectFlags;
}
