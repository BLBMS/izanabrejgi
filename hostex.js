/* 051a */
/* hostex.js */

if (!window.activeOverlayType) window.activeOverlayType = null;
if (!window.hostexScriptLoaded) window.hostexScriptLoaded = false;

function loadHostexScript() {
    return new Promise((resolve, reject) => {
        if (window.hostexScriptLoaded) {
            resolve();
            return;
        }
        if (document.querySelector('script[src*="hostex-widget.js"]')) {
            window.hostexScriptLoaded = true;
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://hostex.io/app/assets/js/hostex-widget.js?version=1795816006946';
        script.type = 'module';
        script.onload = () => {
            window.hostexScriptLoaded = true;
            resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function createHostexWidget() {
    let widget = document.querySelector('hostex-booking-widget');
    if (widget) return widget;
    widget = document.createElement('hostex-booking-widget');
    widget.setAttribute('listing-id', '115139');
    widget.setAttribute('id', 'eyJob3N0X2lkIjoiMTAzNzI3Iiwid2lkZ2V0X2hvc3QiOiJodHRwczovL3cuaG9zdGV4Ym9va2luZy5zaXRlIn0=');
    widget.style.display = 'none';
    document.body.appendChild(widget);
    return widget;
}

// Hostex widget loader – premaknjeno iz index.html 049
const HOSTEX_WIDGET_URL =
    'https://hostex.io/app/assets/js/hostex-widget.js?version=1795816006946';

let hostexWidgetLoadPromise = null;

function loadHostexWidget() {
    if (hostexWidgetLoadPromise) return hostexWidgetLoadPromise;

    const existingScript = document.querySelector('script[data-hostex-widget]');
    if (existingScript) {
        hostexWidgetLoadPromise = Promise.resolve();
        return hostexWidgetLoadPromise;
    }

    hostexWidgetLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = HOSTEX_WIDGET_URL;
        script.dataset.hostexWidget = 'true';
        script.onload = resolve;
        script.onerror = () => {
            hostexWidgetLoadPromise = null;
            reject(new Error('Hostex widget skripte ni bilo mogoče naložiti.'));
        };
        document.head.appendChild(script);
    });

    hostexWidgetLoadPromise.catch(err => console.error(err));
    return hostexWidgetLoadPromise;
}

async function showHostexWidget() {
    // dodano 049
    if (typeof loadHostexWidget === 'function') loadHostexWidget();

    //console.log('👁️ Showing Hostex widget (fullscreen)...');

    if (typeof hideAllOverlays === 'function') {
        hideAllOverlays();
    }

    try {
        await loadHostexScript();
    } catch (error) {
        console.error('Failed to load Hostex script:', error);
        return;
    }

    window.activeOverlayType = 'hostex';

    const widget = createHostexWidget();
    if (!widget) {
        console.error('Failed to create Hostex widget');
        return;
    }

    widget.style.display = 'block';

    // X GUMB - desno zgoraj
    let closeButton = document.getElementById('global-hostex-close');
    if (!closeButton) {
        closeButton = document.createElement('button');
        closeButton.id = 'global-hostex-close';
        closeButton.innerHTML = '×';
        closeButton.title = 'Zapri rezervacije';
        document.body.appendChild(closeButton);
        closeButton.onclick = hideHostexWidget;
    }

    closeButton.style.display = 'flex';

    // Blur ozadje (ne rabimo, ker je widget sam čez vse)
    const blurOverlay = document.getElementById('full-page-blur');
    if (blurOverlay) {
        blurOverlay.classList.remove('active');
    }

    document.body.style.overflow = 'hidden';
}

function hideHostexWidget() {
    //console.log('👁️‍🗨️ Hiding Hostex widget...');

    const widget = document.querySelector('hostex-booking-widget');
    if (widget) widget.style.display = 'none';

    const closeButton = document.getElementById('global-hostex-close');
    if (closeButton) closeButton.style.display = 'none';

    document.body.style.overflow = '';

    if (window.activeOverlayType === 'hostex') {
        window.activeOverlayType = null;
    }
}

// števec klikov na Reserve widget
document.getElementById('reserve-open-widget').addEventListener('click', function() {
  fetch('/__track-click?event=hostex_open');
});

// ESC KEY
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hideHostexWidget();
});

window.showHostexWidget = showHostexWidget;
window.hideHostexWidget = hideHostexWidget;
