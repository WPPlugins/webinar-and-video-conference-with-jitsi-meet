jQuery(document).ready(function(){
    const domain = 'meet.jit.si';
    const api = [];

    jQuery('.jitsi-wrapper').each(function(index, element) {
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
                startScreenSharing: screenSharing
            }
        };
        api[index] = new JitsiMeetExternalAPI(domain, options); 
    });
});