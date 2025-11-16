// ============================================
// SHERY.JS IMAGE MORPHING EFFECT
// ============================================
// Yeh function cursor ke around gooey/morphing effect deta hai
// Cursor move karne par background images reveal hoti hain
// Manual change: "#back" ko kisi aur element ID se replace kar sakte hain

Shery.imageEffect("#back", {
    // style: Effect ka type (0-5 tak different styles hain)
    // Manual change: 0 se 5 tak koi bhi number try karo, har style ka alag effect hai
    style: 4,
    
    config: {
        // a: Effect ki intensity control karta hai (zada value = zada strong effect)
        // Manual change: 0 se 30 tak value badhao/kam karo
        a: { value: 1.49, range: [0, 30] },
        
        // b: Effect ki direction aur shape control karta hai
        // Manual change: -1 se 1 tak value change karo, negative/positive se shape change hoti hai
        b: { value: -0.98, range: [-1, 1] },
        
        // aspect: Image ka aspect ratio (width/height ratio)
        // Manual change: Apni image ke aspect ratio ke hisab se change karo
        aspect: { value: 1.8822947576656774 },
        
        // gooey: Gooey effect enable/disable karta hai (true = on, false = off)
        // Manual change: true ya false kar do
        gooey: { value: true },
        
        // infiniteGooey: Gooey effect infinite loop mein chalega
        // Manual change: true = infinite, false = ek baar
        infiniteGooey: { value: true },
        
        // durationOut: Cursor hataane par effect khatam hone ka time (seconds)
        // Manual change: 0.1 se 5 tak, zada value = slow fade out
        durationOut: { value: 1, range: [0.1, 5] },
        
        // durationln: Cursor aane par effect start hone ka time (seconds)
        // Manual change: 0.1 se 5 tak, zada value = slow fade in
        durationln: { value: 1, range: [0.1, 5] },
        
        // displaceAmount: Image displacement ki amount (kitna image move hogi)
        // Manual change: 0 se 1 tak, zada value = zada movement
        displaceAmount: { value: 0.5 },
        
        // masker: Mask effect enable/disable
        // Manual change: true = mask on, false = mask off
        masker: { value: true },
        
        // maskVa1: Mask ki intensity
        // Manual change: 1 se 5 tak, zada value = zada strong mask
        maskVa1: { value: 1.33, range: [1, 5] },
        
        // scrollType: Scroll par effect kaise trigger hoga (0 = off, 1 = on)
        // Manual change: 0 = scroll se effect nahi, 1 = scroll se effect
        scrollType: { value: 0 },
        
        // geoVertex: Geometry vertices ki detail (zada value = smooth effect)
        // Manual change: 1 se 64 tak, zada value = smoother but slow
        geoVertex: { range: [1, 64], value: 1 },
        
        // noEffectGooey: Gooey effect ko disable karta hai
        // Manual change: true = gooey off, false = gooey on
        noEffectGooey: { value: false },
        
        // onMouse: Mouse cursor follow karega ya nahi (1 = follow, 0 = no follow)
        // Manual change: 1 = cursor follow, 0 = cursor follow nahi karega
        onMouse: { value: 1 },
        
        // noise_speed: Noise effect ki speed (zada value = fast animation)
        // Manual change: 0 se 10 tak, zada value = fast noise
        noise_speed: { value: 1.59, range: [0, 10] },
        
        // metaball: Metaball effect ki intensity (gooey bubbles ka size)
        // Manual change: 0 se 2 tak, zada value = bigger bubbles
        metaball: { value: 0.21, range: [0, 2] },
        
        // discard_threshold: Pixel discard threshold (kitne pixels hide honge)
        // Manual change: 0 se 1 tak, zada value = zada pixels hide
        discard_threshold: { value: 0.5, range: [0, 1] },
        
        // antialias_threshold: Edge smoothing ki threshold
        // Manual change: 0 se 0.1 tak, zada value = smoother edges
        antialias_threshold: { value: 0, range: [0, 0.1] },
        
        // noise_height: Noise ki height/intensity
        // Manual change: 0 se 2 tak, zada value = zada noise
        noise_height: { value: 0.47, range: [0, 2] },
        
        // noise_scale: Noise ka scale/size
        // Manual change: 0 se 100 tak, zada value = bigger noise pattern
        noise_scale: { value: 12.15, range: [0, 100] },
    },
    
    // gooey: Overall gooey effect enable/disable
    // Manual change: true = gooey on, false = gooey off
    gooey: true
})





// ============================================
// TEXT SLIDER ANIMATION (GSAP)
// ============================================
// Yeh function click par text ko slide up/down karta hai
// Har .elem div mein stacked h1 elements hain jo click par change hote hain

// Sabhi .elem divs ko select karta hai (3 columns hain)
// Manual change: ".elem" ko kisi aur class se replace kar sakte hain
var elems = document.querySelectorAll(".elem");

// Har ek .elem div ke liye loop chalta hai
elems.forEach(function (elem) {
    // Har elem ke andar sabhi h1 elements ko select karta hai
    // Manual change: "h1" ko "h2", "p", ya kisi aur tag se replace kar sakte hain
    var h1s = elem.querySelectorAll("h1");
    
    // index: Current visible text ka index track karta hai
    // Manual change: 0 se start hota hai, pehli text show hogi
    var index = 0;
    
    // animating: Animation chal rahi hai ya nahi (double click prevent karta hai)
    // Manual change: false = animation allowed, true = animation block
    var animating = false;

    // Click event listener: #main div par click hone par yeh function chalega
    // Manual change: "#main" ko kisi aur ID se replace kar sakte hain
    document.querySelector("#main").addEventListener("click", function () {
        // Agar animation nahi chal rahi ho tab hi nayi animation start karo
        if(!animating){
            animating = true; // Animation start, ab duplicate clicks block honge
            
            // GSAP Animation: Current text ko upar slide karta hai
            gsap.to(h1s[index], {
                // top: "-=100%": Text ko 100% upar move karta hai (slide up)
                // Manual change: "-=100%" ko "-=50%" kar do agar kam slide chahiye
                top: "-=100%",
                
                // ease: Animation ki easing type (smoothness)
                // Manual change: Expo.easeInOut ko Power2.easeInOut, Elastic.easeOut, etc se replace karo
                ease: Expo.easeInOut,
                
                // duration: Animation kitne seconds mein complete hogi
                // Manual change: 1 ko 0.5 (fast) ya 2 (slow) kar sakte hain
                duration: 1,
                
                // onComplete: Animation complete hone par yeh function chalega
                onComplete: function () {
                    // Current text ko neeche reset karta hai (100% position par)
                    // Manual change: "100%" ko "200%" kar do agar zada neeche chahiye
                    gsap.set(this._targets[0], { top: "100%" });
                    animating = false; // Animation complete, ab nayi animation allow
                },
            });
    
            // Index update: Next text ka index set karta hai
            // Agar last text hai to 0 (pehli text) par wapas jao, warna next index
            // Manual change: Logic ko reverse kar do agar reverse order chahiye
            index === h1s.length - 1 ? (index = 0) : index++;
    
            // Next text ko neeche se upar slide karta hai
            gsap.to(h1s[index], {
                // top: "-=100%": Text ko 100% upar move karta hai
                // Manual change: "-=100%" ko "-=50%" kar do agar kam slide chahiye
                top: "-=100%",
                
                // ease: Animation ki easing type
                // Manual change: Expo.easeInOut ko kisi aur easing se replace karo
                ease: Expo.easeInOut,
                
                // duration: Animation ki duration
                // Manual change: 1 ko 0.5 (fast) ya 2 (slow) kar sakte hain
                duration: 1,
            });
        }
    });
}) 
