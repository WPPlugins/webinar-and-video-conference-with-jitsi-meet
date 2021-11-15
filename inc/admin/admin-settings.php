<?php

if (!defined('ABSPATH')) {
    exit;
}
if (!class_exists('Jitsi_Pro_Admin_Settings')) {
    class Jitsi_Pro_Admin_Settings
    {
        public $settings;
        public $callbacks;
        public $prefix;

        public function __construct()
        {
            include_once JITSI_MEET_WP_FILE_PATH . 'inc/admin/jitsi-pro-admin.php';
            include_once JITSI_MEET_WP_FILE_PATH . 'inc/admin/mannage-callback.php';

            $this->settings  = new Jitsi_Settings();
            $this->callbacks = new Mannage_Callback();
            $this->prefix = 'jitsi_opt_';

            // Fields
            $this->setSettings();
            $this->setSections();
            $this->setFields();
        }

        public static function key()
        {
            return 'jitsi-pro';
        }

        public function setSettings()
        {
            $args = array();

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-api',
            'option_name'  	=> $this->prefix . 'api_key'
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-api',
            'option_name'  => $this->prefix . 'app_id',
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-api',
            'option_name'  => $this->prefix . 'private_key',
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-admin',
            'option_name'  => $this->prefix . 'user_email',
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-admin',
            'option_name'  => $this->prefix . 'user_name',
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-admin',
            'option_name' 	=> $this->prefix . 'user_avatar'
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-admin',
            'option_name'  => $this->prefix . 'user_is_moderator',
        );

            $args[] = array(
            'option_group' => 'jitsi-pro-admin',
            'option_name'  => $this->prefix . 'other_admin_config',
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-config',
            'option_name' 	=> $this->prefix . 'enable_livestream'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-config',
            'option_name' 	=> $this->prefix . 'enable_recording'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-audio',
            'option_name' 	=> $this->prefix . 'start_audio_only'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-audio',
            'option_name' 	=> $this->prefix . 'start_audio_muted'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-audio',
            'option_name' 	=> $this->prefix . 'start_local_audio_muted'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-audio',
            'option_name' 	=> $this->prefix . 'start_silent'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-video',
            'option_name' 	=> $this->prefix . 'video_resolution'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-video',
            'option_name' 	=> $this->prefix . 'maxfullresolutionparticipant'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-config',
            'option_name' 	=> $this->prefix . 'disableSimulcast'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-video',
            'option_name' 	=> $this->prefix . 'startVideoMuted'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-video',
            'option_name' 	=> $this->prefix . 'startWithVideoMuted'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-video',
            'option_name' 	=> $this->prefix . 'startScreenSharing'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-config',
            'option_name' 	=> $this->prefix . 'width'
        );

            $args[] = array(
            'option_group' 	=> 'jitsi-pro-config',
            'option_name' 	=> $this->prefix . 'height'
        );

            $this->settings->setSettings($args);
        }

        public function setSections()
        {
            $args = array(
            array(
                'id'    => $this->prefix . 'api_section',
                'title' => null,
                'page' => 'jitsi-pro-api'
            ),
            array(
                'id'    => $this->prefix . 'admin_section',
                'title' => null,
                'page' => 'jitsi-pro-admin'
            ),
            array(
                'id'	=> $this->prefix . 'config_section',
                'title'	=> null,
                'page'	=> 'jitsi-pro-config'
            ),
            array(
                'id'	=> $this->prefix . 'audio_section',
                'title'	=> null,
                'page'	=> 'jitsi-pro-audio'
            ),
            array(
                'id'	=> $this->prefix . 'video_section',
                'title'	=> null,
                'page'	=> 'jitsi-pro-video'
            )
        );

            $this->settings->setSections($args);
        }

        public function setFields()
        {
            $args = array();

            $args[] = [
            'id'       => $this->prefix . 'app_id',
            'title'    => sprintf(
                '%1$s<svg size="20" viewBox="0 0 24 24" class="sc-htoDjs brCwHT"><g><path fill-rule="evenodd" d="M12 22C6.4771 22 2 17.5228 2 12 2 6.4771 6.4771 2 12 2c5.5228 0 10 4.4771 10 10 0 5.5228-4.4772 10-10 10zm0-2c4.4183 0 8-3.5817 8-8s-3.5817-8-8-8-8 3.5817-8 8 3.5817 8 8 8zm-.9023-2.1289c.2369.2057.5143.3086.832.3086.3073 0 .5781-.1042.8125-.3125.2344-.2083.3516-.4948.3516-.8594 0-.3281-.112-.6042-.336-.8281-.2239-.224-.5-.3359-.8281-.3359-.3333 0-.6146.1119-.8438.3359-.2291.2239-.3437.5-.3437.8281 0 .3698.1185.6576.3555.8633zm-2.504-9.7578c-.3177.5078-.4765 1.009-.4765 1.5039 0 .2396.1002.4622.3008.668.2005.2057.4466.3086.7383.3086.4947 0 .8307-.2943 1.0078-.8829.1875-.5625.4166-.9882.6875-1.2773.2708-.289.6927-.4336 1.2656-.4336.4896 0 .8893.1432 1.1992.4297.3099.2865.4648.638.4648 1.0547 0 .2135-.0507.4114-.1523.5937a2.242 2.242 0 0 1-.375.4961c-.1484.1485-.3893.3685-.7227.6602-.3802.3333-.6822.6211-.9062.8633-.224.2421-.4036.5234-.5391.8437-.1354.3203-.2031.6992-.2031 1.1367 0 .349.0925.612.2774.7891.1849.1771.4127.2656.6836.2656.5208 0 .8307-.2708.9296-.8125.0573-.2552.1003-.4336.1289-.5351a1.6557 1.6557 0 0 1 .1211-.3047c.0521-.1016.1315-.2136.2383-.336.1068-.1224.2487-.2643.4258-.4257.6406-.573 1.0846-.9805 1.332-1.2227.2474-.2422.461-.53.6407-.8633.1796-.3333.2695-.7213.2695-1.164 0-.5625-.1576-1.0834-.4727-1.5625-.3151-.4792-.7617-.8581-1.3398-1.1368-.5781-.2786-1.2448-.418-2-.418-.8125 0-1.5234.1667-2.1328.5-.6094.3334-1.073.754-1.3907 1.2618z" clip-rule="evenodd"></path></g></svg><span class="description desc-pro">%2$s<a target="blank" href="%3$s">%4$s</a></span>',
                __('APP ID', 'jitsi-pro'),
                __('Get it from ', 'jitsi-pro'),
                esc_url('https://jaas.8x8.vc/#/apikeys'),
                __('JAAS Admin', 'jitsi-pro')
            ),
            'callback' => [$this->callbacks, 'jitsi_textrea'],
            'page'     => 'jitsi-pro-api',
            'section'  => $this->prefix . 'api_section',
            'args'     => [
                'label_for' => $this->prefix . 'app_id',
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'       => $this->prefix . 'api_key',
            'title'    => sprintf(
                '%1$s<svg size="20" viewBox="0 0 24 24" class="sc-htoDjs brCwHT"><g><path fill-rule="evenodd" d="M12 22C6.4771 22 2 17.5228 2 12 2 6.4771 6.4771 2 12 2c5.5228 0 10 4.4771 10 10 0 5.5228-4.4772 10-10 10zm0-2c4.4183 0 8-3.5817 8-8s-3.5817-8-8-8-8 3.5817-8 8 3.5817 8 8 8zm-.9023-2.1289c.2369.2057.5143.3086.832.3086.3073 0 .5781-.1042.8125-.3125.2344-.2083.3516-.4948.3516-.8594 0-.3281-.112-.6042-.336-.8281-.2239-.224-.5-.3359-.8281-.3359-.3333 0-.6146.1119-.8438.3359-.2291.2239-.3437.5-.3437.8281 0 .3698.1185.6576.3555.8633zm-2.504-9.7578c-.3177.5078-.4765 1.009-.4765 1.5039 0 .2396.1002.4622.3008.668.2005.2057.4466.3086.7383.3086.4947 0 .8307-.2943 1.0078-.8829.1875-.5625.4166-.9882.6875-1.2773.2708-.289.6927-.4336 1.2656-.4336.4896 0 .8893.1432 1.1992.4297.3099.2865.4648.638.4648 1.0547 0 .2135-.0507.4114-.1523.5937a2.242 2.242 0 0 1-.375.4961c-.1484.1485-.3893.3685-.7227.6602-.3802.3333-.6822.6211-.9062.8633-.224.2421-.4036.5234-.5391.8437-.1354.3203-.2031.6992-.2031 1.1367 0 .349.0925.612.2774.7891.1849.1771.4127.2656.6836.2656.5208 0 .8307-.2708.9296-.8125.0573-.2552.1003-.4336.1289-.5351a1.6557 1.6557 0 0 1 .1211-.3047c.0521-.1016.1315-.2136.2383-.336.1068-.1224.2487-.2643.4258-.4257.6406-.573 1.0846-.9805 1.332-1.2227.2474-.2422.461-.53.6407-.8633.1796-.3333.2695-.7213.2695-1.164 0-.5625-.1576-1.0834-.4727-1.5625-.3151-.4792-.7617-.8581-1.3398-1.1368-.5781-.2786-1.2448-.418-2-.418-.8125 0-1.5234.1667-2.1328.5-.6094.3334-1.073.754-1.3907 1.2618z" clip-rule="evenodd"></path></g></svg><span class="description desc-pro">%2$s<a target="blank" href="%3$s">%4$s</a></span>',
                __('API Key', 'jitsi-pro'),
                __('Get it from ', 'jitsi-pro'),
                esc_url('https://jaas.8x8.vc/#/apikeys'),
                __('JAAS Admin', 'jitsi-pro')
            ),
            'callback' => [$this->callbacks, 'jitsi_textrea'],
            'page'     => 'jitsi-pro-api',
            'section'  => $this->prefix . 'api_section',
            'args'     => [
                'label_for' => $this->prefix . 'api_key',
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'private_key',
            'title'		=> sprintf(
                '%1$s<svg size="20" viewBox="0 0 24 24" class="sc-htoDjs brCwHT"><g><path fill-rule="evenodd" d="M12 22C6.4771 22 2 17.5228 2 12 2 6.4771 6.4771 2 12 2c5.5228 0 10 4.4771 10 10 0 5.5228-4.4772 10-10 10zm0-2c4.4183 0 8-3.5817 8-8s-3.5817-8-8-8-8 3.5817-8 8 3.5817 8 8 8zm-.9023-2.1289c.2369.2057.5143.3086.832.3086.3073 0 .5781-.1042.8125-.3125.2344-.2083.3516-.4948.3516-.8594 0-.3281-.112-.6042-.336-.8281-.2239-.224-.5-.3359-.8281-.3359-.3333 0-.6146.1119-.8438.3359-.2291.2239-.3437.5-.3437.8281 0 .3698.1185.6576.3555.8633zm-2.504-9.7578c-.3177.5078-.4765 1.009-.4765 1.5039 0 .2396.1002.4622.3008.668.2005.2057.4466.3086.7383.3086.4947 0 .8307-.2943 1.0078-.8829.1875-.5625.4166-.9882.6875-1.2773.2708-.289.6927-.4336 1.2656-.4336.4896 0 .8893.1432 1.1992.4297.3099.2865.4648.638.4648 1.0547 0 .2135-.0507.4114-.1523.5937a2.242 2.242 0 0 1-.375.4961c-.1484.1485-.3893.3685-.7227.6602-.3802.3333-.6822.6211-.9062.8633-.224.2421-.4036.5234-.5391.8437-.1354.3203-.2031.6992-.2031 1.1367 0 .349.0925.612.2774.7891.1849.1771.4127.2656.6836.2656.5208 0 .8307-.2708.9296-.8125.0573-.2552.1003-.4336.1289-.5351a1.6557 1.6557 0 0 1 .1211-.3047c.0521-.1016.1315-.2136.2383-.336.1068-.1224.2487-.2643.4258-.4257.6406-.573 1.0846-.9805 1.332-1.2227.2474-.2422.461-.53.6407-.8633.1796-.3333.2695-.7213.2695-1.164 0-.5625-.1576-1.0834-.4727-1.5625-.3151-.4792-.7617-.8581-1.3398-1.1368-.5781-.2786-1.2448-.418-2-.418-.8125 0-1.5234.1667-2.1328.5-.6094.3334-1.073.754-1.3907 1.2618z" clip-rule="evenodd"></path></g></svg><span class="description desc-pro">%2$s</span>',
                __('Private Key', 'jitsi-pro'),
                __('Paste private key content here ', 'jitsi-pro')
            ),
           'callback'	=> [$this->callbacks, 'jitsi_textrea'],
            'page'		=> 'jitsi-pro-api',
            'section'	=> $this->prefix . 'api_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'private_key',
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'       => $this->prefix . 'user_email',
            'title'    => __('User Email', 'jitsi-pro') . '<span class="description desc-pro">' . __('Email address of admin', 'jitsi-pro') . '</span>',
            'callback' => [$this->callbacks, 'jitsi_general'],
            'page'     => 'jitsi-pro-admin',
            'section'  => $this->prefix . 'admin_section',
            'args'     => [
                'label_for' => $this->prefix . 'user_email',
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'       => $this->prefix . 'user_name',
            'title'    => __('User Username', 'jitsi-pro') . '<span class="description desc-pro">' . __('Username of the admin', 'jitsi-pro') . '</span>',
            'callback' => [$this->callbacks, 'jitsi_general'],
            'page'     => 'jitsi-pro-admin',
            'section'  => $this->prefix . 'admin_section',
            'args'     => [
                'label_for' => $this->prefix . 'user_name',
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'user_avatar',
            'title'		=> __('User Avatar', 'jitsti-pro') . '<span class="description desc-pro">' . __('The avatar url of the admin user', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_single_img'],
            'page'		=> 'jitsi-pro-admin',
            'section'	=> $this->prefix . 'admin_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'user_avatar',
                'default'   => JITSI_MEET_WP_URL.'/assets/img/avatar.png',
                'size'      => __('280x70px png, up to 4MB', 'jitsi-pro'),
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'       => $this->prefix . 'user_is_moderator',
            'title'    => __('User is Moderator', 'jitsi-pro') . '<span class="description desc-pro">' . __('Set default user as moderator', 'jitsi-pro') . '</span>',
            'callback' => [$this->callbacks, 'jitsi_switch'],
            'page'     => 'jitsi-pro-admin',
            'section'  => $this->prefix . 'admin_section',
            'args'     => [
                'label_for' => $this->prefix . 'user_is_moderator',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'       => $this->prefix . 'other_admin_config',
            'title'    => __('Other Admin Config', 'jitsi-pro') . '<span class="description desc-pro">' . __('Those are on https://jaas.8x8.vc/#/branding', 'jitsi-pro') . '</span>',
            'callback' => [$this->callbacks, 'jitsi_other_admin'],
            'page'     => 'jitsi-pro-admin',
            'section'  => $this->prefix . 'admin_section',
            'args'     => [
                'label_for' => $this->prefix . 'other_admin_config',
                'default'   => 1,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'width',
            'title'		=> __('Meeting Width', 'jitsti-pro') . '<span class="description">' . __('Width in pixel when not on fullscreen', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_number'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'width',
                'default'   => 1080
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'height',
            'title'		=> __('Meeting Height', 'jitsti-pro') . '<span class="description">' . __('Height in pixel when not on fullscreen', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_number'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'height',
                'default'   => 720
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'enableWelcomePage',
            'title'		=> __('Welcome Page', 'jitsti-pro') . '<span class="description desc-pro">' . __('Enable/Disable welcome page', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'enableWelcomePage',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'start_local_audio_muted',
            'title'		=> __('Yourself muted', 'jitsti-pro') . '<span class="description">' . __('Start with yourself muted', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-audio',
            'section'	=> $this->prefix . 'audio_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'start_local_audio_muted',
                'default'   => 0
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'start_audio_only',
            'title'		=> __('Audio Only', 'jitsti-pro') . '<span class="description desc-pro">' . __('Start conference on audio only', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-audio',
            'section'	=> $this->prefix . 'audio_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'start_audio_only',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'start_audio_muted',
            'title'		=> __('Audio Muted', 'jitsti-pro') . '<span class="description desc-pro">' . __('Participant after nth will be muted', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_number'],
            'page'		=> 'jitsi-pro-audio',
            'section'	=> $this->prefix . 'audio_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'start_audio_muted',
                'default'   => 10,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'start_silent',
            'title'		=> __('Start Silent', 'jitsti-pro') . '<span class="description desc-pro">' . __('Disable local audio output', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-audio',
            'section'	=> $this->prefix . 'audio_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'start_silent',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'startWithVideoMuted',
            'title'		=> __('Start Video Muted', 'jitsti-pro') . '<span class="description">' . __('Start call with video muted', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-video',
            'section'	=> $this->prefix . 'video_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'startWithVideoMuted',
                'default'   => 0
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'startScreenSharing',
            'title'		=> __('Start Screen Sharing', 'jitsti-pro') . '<span class="description">' . __('Start call with screen sharing instead of camera video', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-video',
            'section'	=> $this->prefix . 'video_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'startScreenSharing',
                'default'   => 0
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'video_resolution',
            'title'		=> __('Video Resolution', 'jitsti-pro') . '<span class="description desc-pro">' . __('Start with preferred resolution', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_select'],
            'page'		=> 'jitsi-pro-video',
            'section'	=> $this->prefix . 'video_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'video_resolution',
                'default'   => 720,
                'options'   => array(
                    480     => '480p',
                    720     => '720p',
                    1080    => '1080p',
                    1440    => '1440p',
                    1080    => '1080p',
                    2160    => '2160p',
                    4320    => '4320p'
                ),
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'maxfullresolutionparticipant',
            'title'		=> __('Max Full Resolution', 'jitsti-pro') . '<span class="description desc-pro">' . __('Number of participant with default resolution', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_number'],
            'page'		=> 'jitsi-pro-video',
            'section'	=> $this->prefix . 'video_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'maxfullresolutionparticipant',
                'default'   => 2,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'startVideoMuted',
            'title'		=> __('Video Muted After', 'jitsti-pro') . '<span class="description desc-pro">' . __('Every participant after nth will start video muted', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_number'],
            'page'		=> 'jitsi-pro-video',
            'section'	=> $this->prefix . 'video_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'startVideoMuted',
                'default'   => 10,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'enable_livestream',
            'title'		=> __('Enable Livestream', 'jitsti-pro') . '<span class="description desc-pro">' . __('Turn on livestreaming', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'enable_livestream',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'enable_recording',
            'title'		=> __('Enable Recording', 'jitsti-pro') . '<span class="description desc-pro">' . __('Turn on to record the meeting', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'enable_recording',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'enable_outbound',
            'title'		=> __('Enable Outbound', 'jitsti-pro') . '<span class="description desc-pro">' . __('Allow outbound on the meeting', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'enable_outbound',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'enable_transcription',
            'title'		=> __('Enable Transcription', 'jitsti-pro') . '<span class="description desc-pro">' . __('Transcript the meeting', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'enable_transcription',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $args[] = [
            'id'		=> $this->prefix . 'disableSimulcast',
            'title'		=> __('Simulcast', 'jitsti-pro') . '<span class="description desc-pro">' . __('Enable/Disable simulcast', 'jitsi-pro') . '</span>',
            'callback'	=> [$this->callbacks, 'jitsi_switch'],
            'page'		=> 'jitsi-pro-config',
            'section'	=> $this->prefix . 'config_section',
            'args'		=> [
                'label_for'	=> $this->prefix . 'disableSimulcast',
                'default'   => 0,
                'disabled'  => true
            ]
        ];

            $this->settings->setFields($args);
        }
    }

    new Jitsi_Pro_Admin_Settings();
}
