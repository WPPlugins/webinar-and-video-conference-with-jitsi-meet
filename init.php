<?php 

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Make sure the same class is not loaded twice
if ( ! class_exists( 'Jitsi_Meet_WP' ) ) {
	/**
	 * Main Jiti Meet WP Class
	 *
	 * The main class that initiates and runs the Jitsi Meet WP plugin.
	 *
	 * @since 1.0.0
	 */
	final class Jitsi_Meet_WP {
		/**
		 * Instance
		 *
		 * Holds a single instance of the `Jitsi_Meet_WP` class.
		 *
		 * @since 1.0.0
		 *
		 * @access private
		 * @static
		 *
		 * @var Jitsi_Meet_WP A single instance of the class.
		 */
		private static $_instance = null;

		/**
		 * Instance
		 *
		 * Ensures only one instance of the class is loaded or can be loaded.
		 *
		 * @return Jitsi_Meet_WP An instance of the class.
		 * @since 1.0.0
		 *
		 * @access public
		 * @static
		 *
		 */
		public static function instance() {
			if ( is_null( self::$_instance ) ) {
				self::$_instance = new self();
			}

			return self::$_instance;
		}

		/**
		 * Clone
		 *
		 * Disable class cloning.
		 *
		 * @return void
		 * @since 1.0.0
		 *
		 * @access protected
		 *
		 */
		public function __clone() {
			// Cloning instances of the class is forbidden
			_doing_it_wrong( __FUNCTION__, esc_html__( 'Cheatin&#8217; huh?', 'jitsi-meet-wp' ), '1.0.0' );
		}

		/**
		 * Wakeup
		 *
		 * Disable unserializing the class.
		 *
		 * @return void
		 * @since 1.7.0
		 *
		 * @access protected
		 *
		 */
		public function __wakeup() {
			// Unserializing instances of the class is forbidden.
			_doing_it_wrong( __FUNCTION__, esc_html__( 'Cheatin&#8217; huh?', 'jitsi-meet-wp' ), '1.0.0' );
		}

		/**
		 * Constructor
		 *
		 * Initialize the Jitsi Meet WP plugins.
		 *
		 * @since 1.0.0
		 *
		 * @access public
		 */
		public function __construct() {
			register_activation_hook( __FILE__, [ $this, 'jitsi_meet_wp_activate' ] );
			add_action( 'init', [ $this, 'i18n' ] );
			add_action( 'admin_menu', array( $this, 'jitsi_meet_wp_admin_menu_page' ) );
			add_action('admin_enqueue_scripts', [$this, 'jitsi_meet_wp_editor_scripts']);
			$this->jitsi_meet_wp_appsero_init_tracker();

			add_shortcode('jitsi-meet-wp', array($this, 'jitsi_shortcode_render'));
		}

		/**
		 * On activation hook
		 *
		 *
		 * @since 1.0.0
		 *
		 * @access public
		 */
		public function jitsi_meet_wp_activate(){
			update_option('jitsi_meet_wp_version', JITSI_MEET_WP_VERSION );
		}


		/**
		 * Load Textdomain
		 *
		 * Load plugin localization files.
		 *
		 * @since 1.0.0
		 *
		 * @access public
		 */
		public function i18n() {
			load_plugin_textdomain( 'jitsi-meet-wp', false, plugin_basename( dirname( __FILE__ ) ) . '/languages' );
		}

		/**
		 * Admin Menu page
		 *
		 * @since 1.0.0
		 *
		 * @access public
		 */
		public function jitsi_meet_wp_admin_menu_page() {
			add_menu_page(
				'Jitsi Meet',
				esc_html__('Jitsi Meet', 'jitsi-meet-wp'),
				'manage_options',
				'jitsi-meet',
				array( $this, 'jitsi_meet_wp_manu_page_settings' ),
				'data:image/svg+xml;base64,' . base64_encode('<svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512"><g><path fill="black" d="m296 256c0-22.056-17.944-40-40-40s-40 17.944-40 40 17.944 40 40 40 40-17.944 40-40zm-40 20c-11.028 0-20-8.972-20-20s8.972-20 20-20 20 8.972 20 20-8.972 20-20 20z"/><path fill="black" d="m70 476h141c5.522 0 10-4.477 10-10s-4.478-10-10-10h-141c-24.146 0-44.35-17.206-48.995-40.01h469.99c-4.645 22.804-24.849 40.01-48.995 40.01h-141c-5.522 0-10 4.477-10 10s4.478 10 10 10h141c38.598 0 70-31.402 70-70 0-5.523-4.478-10-10-10h-35v-260c0-5.523-4.478-10-10-10h-71v-80c0-3.688-2.03-7.077-5.281-8.817-3.252-1.74-7.199-1.549-10.266.497l-74.453 49.635v-41.315c0-5.523-4.478-10-10-10h-150c-5.522 0-10 4.477-10 10v80h-71c-5.522 0-10 4.477-10 10v260h-35c-5.522 0-10 4.477-10 10 0 38.598 31.402 70 70 70zm236-80h-100v-30c0-27.57 22.43-50 50-50s50 22.43 50 50zm60-331.315v82.63l-61.973-41.315zm-220-8.685h130v100h-130zm-81 90h61v20c0 5.523 4.478 10 10 10h150c5.522 0 10-4.477 10-10v-41.315l74.453 49.635c3.073 2.049 7.019 2.234 10.266.497 3.251-1.74 5.281-5.129 5.281-8.817v-20h61v250h-121v-30c0-38.598-31.402-70-70-70s-70 31.402-70 70v30h-121z"/><circle cx="256" cy="466" r="10"/></g></svg>'),
				'80'
			);
		}

		public function jitsi_meet_wp_manu_page_settings() {
			require_once JITSI_MEET_WP_FILE_PATH . 'inc/functions-settings.php';
		}

		/**
		 * Editor Scripts
		 */

		 public function jitsi_meet_wp_editor_scripts(){
			wp_enqueue_script( 'jitsi-admin-script', plugins_url('/blocks/dist/jitsi.admin.js', __FILE__), array('jquery', 'wp-blocks'), filemtime( plugin_dir_path( __FILE__ ) . '/blocks/dist/jitsi.admin.js' ) );
		 }

		/**
		 * Initialize the plugin tracker
		 *
		 * @return void
		 */
		function jitsi_meet_wp_appsero_init_tracker() {

			if ( ! class_exists( 'Appsero\Client' ) ) {
			require_once __DIR__ . '/appsero/src/Client.php';
			}

			$client = new Appsero\Client( '00788961-f5f7-4117-8a26-a99508aa506b', 'Webinar and Video Conference with Jitsi Meet', __FILE__ );

			// Active insights
			$client->insights()->init();

			// Active automatic updater
			$client->updater();

		}


		/**
		 * Shortcode
		 */

		 public function jitsi_shortcode_render($args){
			$params = extract(shortcode_atts(array(
				'name'	=> 'SampleJitsiMeetRoom',
				'width' => 700,
				'height' => 700
			), $args));

			$output = sprintf('<div class="jitsi-wrapper" data-name="%1$s" data-width="%2$s" data-height="%3$s" style="width:%2$spx"></div>', $name, $width, $height);
			return $output;
		 }



	}
}