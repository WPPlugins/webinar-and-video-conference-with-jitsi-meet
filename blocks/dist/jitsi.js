jQuery(window).on("elementor/frontend/init", function() {
    'use strict';
    elementorFrontend.hooks.addAction(
        "frontend/element_ready/jitsi_elementor.default",
        function() {
            initJitsi('.jitsi-wrapper-elementor')
        }
    );
});

function initJitsi(elem){
    const domain = 'meet.jit.si';
    const api = [];
    jQuery(elem).each(function(index, element) {
        var roomName = jQuery(element).data('name'),
            width = jQuery(element).data('width'),
            height = jQuery(element).data('height'),
            muted = jQuery(element).data('mute'),
            videoMuted = jQuery(element).data('videomute');
            screenSharing = jQuery(element).data('screen');

        const options = {
            roomName,
            width,
            height,
            parentNode: element,
            configOverwrite: { 
                startWithAudioMuted: muted,
                startWithVideoMuted: videoMuted,
                startScreenSharing: screenSharing,
                enableWelcomePage: false,
                enableCLosePage : false
            },
            interfaceConfigOverwrite: {
                SHOW_CHROME_EXTENSION_BANNER: false,
                SHOW_PROMOTIONAL_CLOSE_PAGE: false
            }
        };
        api[index] = new JitsiMeetExternalAPI(domain, options); 
    });
}
jQuery(document).ready(function() {
    'use strict';
    initJitsi('.jitsi-wrapper');
});