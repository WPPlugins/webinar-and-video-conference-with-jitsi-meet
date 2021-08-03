<?php

/**
 * Update Settings
 */
?>

<div class="wrap jitsi-wrap">
    <?php settings_errors(); ?>
    <h3 class="title">
        <svg xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 512 512" height="50" viewBox="0 0 512 512"
            width="50">
            <g>
                <path fill="black"
                    d="m296 256c0-22.056-17.944-40-40-40s-40 17.944-40 40 17.944 40 40 40 40-17.944 40-40zm-40 20c-11.028 0-20-8.972-20-20s8.972-20 20-20 20 8.972 20 20-8.972 20-20 20z" />
                <path fill="black"
                    d="m70 476h141c5.522 0 10-4.477 10-10s-4.478-10-10-10h-141c-24.146 0-44.35-17.206-48.995-40.01h469.99c-4.645 22.804-24.849 40.01-48.995 40.01h-141c-5.522 0-10 4.477-10 10s4.478 10 10 10h141c38.598 0 70-31.402 70-70 0-5.523-4.478-10-10-10h-35v-260c0-5.523-4.478-10-10-10h-71v-80c0-3.688-2.03-7.077-5.281-8.817-3.252-1.74-7.199-1.549-10.266.497l-74.453 49.635v-41.315c0-5.523-4.478-10-10-10h-150c-5.522 0-10 4.477-10 10v80h-71c-5.522 0-10 4.477-10 10v260h-35c-5.522 0-10 4.477-10 10 0 38.598 31.402 70 70 70zm236-80h-100v-30c0-27.57 22.43-50 50-50s50 22.43 50 50zm60-331.315v82.63l-61.973-41.315zm-220-8.685h130v100h-130zm-81 90h61v20c0 5.523 4.478 10 10 10h150c5.522 0 10-4.477 10-10v-41.315l74.453 49.635c3.073 2.049 7.019 2.234 10.266.497 3.251-1.74 5.281-5.129 5.281-8.817v-20h61v250h-121v-30c0-38.598-31.402-70-70-70s-70 31.402-70 70v30h-121z" />
                <circle cx="256" cy="466" r="10" />
            </g>
        </svg>
        <span><?php echo esc_html__('Webinar and Video Conference with Jitsi Meet', 'jitsi-meet-wp') ?></span>
    </h3>

    <div class="jisti-admin-tab-links">
        <a class="active-jitsi-tab-link"
            href="#setup-jitsi-gutenberg"><?php _e('Embed with Gutenberg Block', 'jitsi-meet-wp'); ?></a>
        <a href="#setup-jitsi-shortcode"><?php _e('Embed with Shortcode', 'jitsi-meet-wp'); ?></a>
    </div>
    <div class="jisti-admin-box">
        <div id="setup-jitsi-gutenberg" class="jitsi-tab active-jitsi-tab">
            <div class="jitsi-video">
                <iframe width="1280" height="720" src="https://www.youtube.com/embed/747LSskWDac" frameborder="0"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen></iframe>
            </div>
            <div class="text-docs">
                <h4><?php esc_html_e('How to set a conference room', 'jitsi-meet-wp'); ?></h4>
                <p><?php esc_html_e('Very simple and easy steps', 'jitsi-meet-wp'); ?></p>
                <ul>
                    <li>
                        <span
                            class="text-docs-item-content"><?php esc_html_e('While you are on the post/page edit screen click on gutenberg plus icon to add a new gutenberg block', 'jitsi-meet-wp') ?></span>
                        <img class="text-docs-item-img" src="<?php echo JITSI_MEET_WP_URL . '/docs/img/step-1.png'; ?>"
                            alt="<?php esc_attr_e('Add new gutenberg block on page', 'jitsi-meet-wp'); ?>" />
                    </li>
                    <li>
                        <span
                            class="text-docs-item-content"><?php esc_html_e('Add "Jitsi Meet" from "Embeds" category', 'jitsi-meet-wp') ?></span>
                        <img class="text-docs-item-img" src="<?php echo JITSI_MEET_WP_URL . '/docs/img/step-2.png'; ?>"
                            alt="<?php esc_attr_e('Add Jitsi Meet from Embeds category', 'jitsi-meet-wp'); ?>" />
                    </li>
                    <li>
                        <span
                            class="text-docs-item-content"><?php esc_html_e('Set width and height and you are done', 'jitsi-meet-wp') ?></span>
                        <img class="text-docs-item-img" src="<?php echo JITSI_MEET_WP_URL . '/docs/img/step-3.png'; ?>"
                            alt="<?php esc_attr_e('Jitsi Meet Settings', 'jitsi-meet-wp'); ?>" />
                    </li>
                </ul>
            </div>
        </div>
        <div id="setup-jitsi-shortcode" class="jitsi-tab">
            <div class="text-docs">
                <h4><?php esc_html_e('How to set with shortcode', 'jitsi-meet-wp'); ?></h4>
                <p><?php esc_html_e('Setup a video conference room with shortcode', 'jitsi-meet-wp'); ?></p>
                <p class="text-docs-item-content">
                    <?php esc_html_e('Write down the shortcode \'[jitsi-meet-wp/]\' and set width, height and name of conference where', 'jitsi-meet-wp') ?>
                </p>
                <ul>
                    <li><strong>name: </strong>A unique name to generate the url of the room</li>
                    <li><strong>width: </strong>Width of the jitsi meet embeded</li>
                    <li><strong>height: </strong>Height of the jitsi meet embeded</li>
                </ul>
                <img class="text-docs-item-img" src="<?php echo JITSI_MEET_WP_URL . '/docs/img/step-2.1.png'; ?>"
                    alt="<?php esc_attr_e('Jitsi Meet Settings', 'jitsi-meet-wp'); ?>" />
            </div>
        </div>
    </div>
</div>