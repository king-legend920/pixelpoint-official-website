import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { TextPlugin } from "gsap/TextPlugin";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger, Draggable, TextPlugin);


/* ==========================================
   PIXELPOINT WEBSTUDIO
   MAIN JAVASCRIPT
========================================== */



/* ==========================================
   PIXELPOINT CAPABILITIES
========================================== */

const capabilities = [

  {
    id: "business-websites",
    title: "Business Websites",
    eyebrow: "DIGITAL BUSINESS PRESENCE",

    description:
      "Professional websites designed to communicate your value, establish credibility and turn visitors into enquiries.",

    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Modern professional office environment",

    features: [
      "Premium business-focused design",
      "Responsive desktop and mobile experiences",
      "Service and company presentations",
      "Contact forms and enquiry integration"
    ]

  },

  {
    id: "ecommerce",
    title: "E-commerce Experiences",
    eyebrow: "ONLINE COMMERCE",

    description:
      "Online shopping experiences that help businesses present products, organise their catalogues and sell digitally.",

    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Online payment and shopping experience",

    features: [
      "Product catalogues",
      "Shopping cart experiences",
      "Checkout integration",
      "Responsive shopping interfaces"
    ]

  },

  {
    id: "web-applications",
    title: "Web Applications",
    eyebrow: "CUSTOM DIGITAL SOFTWARE",

    description:
      "Interactive browser-based applications built around specific business operations, workflows and user needs.",

    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Digital analytics and application interface",

    features: [
      "Custom application interfaces",
      "Interactive dashboards",
      "Data-driven functionality",
      "Business workflow tools"
    ]

  },

  {
    id: "real-estate",
    title: "Real Estate Platforms",
    eyebrow: "PROPERTY EXPERIENCES",

    description:
      "Property-focused digital platforms that make it easier to present listings, communicate property information and attract potential buyers.",

    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Contemporary luxury residential property",

    features: [
      "Property listing experiences",
      "Property galleries",
      "Enquiry and contact systems",
      "Responsive property presentations"
    ]

  },

  {
    id: "construction",
    title: "Construction & Engineering",
    eyebrow: "INDUSTRY-SPECIFIC WEBSITES",

    description:
      "Professional digital experiences for construction, engineering and technical businesses to present their services and capabilities.",

    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Construction and engineering work",

    features: [
      "Company and service presentations",
      "Project and work galleries",
      "Enquiry integration",
      "Professional industry-focused design"
    ]

  },

  {
    id: "automotive",
    title: "Automotive Experiences",
    eyebrow: "PREMIUM AUTOMOTIVE DESIGN",

    description:
      "Visually rich automotive websites designed for dealerships, vehicle brands and businesses in the automotive industry.",

    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Premium automotive vehicle photography",

    features: [
      "Vehicle presentation experiences",
      "Automotive image galleries",
      "Premium visual interactions",
      "Enquiry and dealership integration"
    ]

  },

  {
    id: "digital-experiences",
    title: "Custom Digital Experiences",
    eyebrow: "BEYOND STANDARD WEBSITES",

    description:
      "Purpose-built digital experiences combining creative interfaces, custom functionality and interactive technology.",

    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&h=1450&q=85",

    alt: "Creative digital technology workspace",

    features: [
      "Custom interface concepts",
      "Interactive experiences",
      "Advanced animations",
      "Tailored digital functionality"
    ]

  }

];


/* ==========================================
   GENERAL HELPERS
========================================== */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const formatNaira = value =>
  "₦" + Number(value).toLocaleString("en-NG");


/* ==========================================
   PAGE LOADER
========================================== */

window.addEventListener("load", () => {

  const loader = $("#pageLoader");

  setTimeout(() => {
    loader?.classList.add("loaded");
    document.body.classList.add("page-ready");

    ScrollTrigger.refresh();

  }, 1100);

});


/* ==========================================
   CURRENT YEAR
========================================== */

$("#currentYear").textContent = new Date().getFullYear();


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

menuToggle.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

});

$$(".main-nav a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* ==========================================
   HERO IMAGE FLOATING
========================================== */

if (!prefersReducedMotion) {

  $$(".hero-photo").forEach((photo, index) => {

    gsap.to(photo, {
      y: index % 2 === 0 ? -18 : 18,
      rotationZ: index % 2 === 0 ? 2 : -2,
      duration: 4 + index * 0.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  });

  gsap.from(".hero-content > *", {
    opacity: 0,
    y: 25,
    duration: 1,
    stagger: 0.13,
    ease: "power3.out",
    delay: 0.8
  });

}



/* ==========================================
   ABOUT + SERVICES
   RESPONSIVE SCROLL ANIMATIONS
========================================== */

const cylinder = $("#cylinder");
const cylinderStage = $("#cylinderStage");
const cylinderCards = $$(".cylinder-card");

const servicesStack = $("#servicesStack");
const serviceCards = $$(".service-card");


/* ------------------------------------------
   ABOUT: TRUE CYLINDER GEOMETRY
------------------------------------------ */

function positionCylinder() {
  if (!cylinder || !cylinderCards.length) return;

  const cardWidth = cylinderCards[0].getBoundingClientRect().width;
  const count = cylinderCards.length;

  // Correct radius for equally spaced cards.
  const radius = cardWidth / (2 * Math.tan(Math.PI / count));

  cylinderCards.forEach((card, index) => {
    const angle = (360 / count) * index;

    // IMPORTANT:
    // Rotate around the centre first, then move outward.
    // Do not replace this with separate GSAP rotationY/z props.
    card.style.transform =
      `rotateY(${angle}deg) translateZ(${radius}px)`;
  });
}


/* ------------------------------------------
   RESPONSIVE ANIMATION CONTEXT
------------------------------------------ */

const responsiveAnimations = gsap.matchMedia();

responsiveAnimations.add(
  {
    mobile: "(max-width: 700px)",
    desktop: "(min-width: 701px)",
    reduceMotion: "(prefers-reduced-motion: reduce)"
  },
  (context) => {

    const { mobile, reduceMotion } = context.conditions;

    /* ABOUT CYLINDER */

    positionCylinder();

    if (reduceMotion) {
      cylinderCards.forEach(card => {
        card.style.transform = "none";
      });

      gsap.set(cylinder, { clearProps: "transform" });

    } else {

      gsap.set(cylinder, {
        rotationY: 0,
        transformOrigin: "50% 50%"
      });

      gsap.to(cylinder, {
        rotationY: -360,
        ease: "none",

        scrollTrigger: {
          id: "pixelpoint-about-cylinder",
          trigger: cylinderStage,
          start: "top 22%",
          end: mobile ? "+=1450" : "+=1650",
          scrub: 0.8,
          pin: cylinderStage,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    }


    /* SERVICES STACK */

    if (!servicesStack || !serviceCards.length) return;

    if (reduceMotion) {

      gsap.set(serviceCards, {
        clearProps: "all"
      });

      serviceCards.forEach(card => {
        card.style.position = "relative";
        card.style.transform = "none";
        card.style.opacity = "1";
        card.style.visibility = "visible";
      });

      servicesStack.style.height = "auto";

      return;
    }

    servicesStack.style.height = mobile ? "390px" : "420px";

    serviceCards.forEach((card, index) => {
      card.style.position = "absolute";
      card.style.left = "0";
      card.style.top = "0";
      card.style.width = "100%";
      card.style.zIndex = String(index + 1);
      card.style.margin = "0";
    });

    gsap.set(serviceCards, {
      y: mobile ? 430 : 470,
      x: 0,
      scale: 0.97,
      rotationX: 3,
      autoAlpha: 0,
      transformOrigin: "50% 100%"
    });

    const stackTimeline = gsap.timeline({

      scrollTrigger: {
        id: "pixelpoint-services-stack",
        trigger: servicesStack,
        start: "top 22%",
        end: mobile ? "+=1750" : "+=1950",
        scrub: 0.8,
        pin: servicesStack,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }

    });

    serviceCards.forEach((card, index) => {

      // Each new card lands slightly above the previous one.
      const landingY = index * 13;

      stackTimeline.to(card, {
        y: landingY,
        scale: 1,
        rotationX: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power2.out"
      });

      // A small physical landing movement on the visible stack.
// Shake the stack after landing, except after the fifth card.
if (index < serviceCards.length - 1) {

  stackTimeline
    .to(serviceCards.slice(0, index + 1), {
      x: 2,
      duration: 0.035,
      ease: "none"
    })
    .to(serviceCards.slice(0, index + 1), {
      x: -2,
      duration: 0.035,
      ease: "none"
    })
    .to(serviceCards.slice(0, index + 1), {
      x: 0,
      duration: 0.07,
      ease: "none"
    });

}

    });

    // No global ScrollTrigger destruction on resize.
    // matchMedia handles reverting and rebuilding these animations.
  }
);


/* ------------------------------------------
   RECALCULATE AFTER FONTS / IMAGES LOAD
------------------------------------------ */

window.addEventListener("load", () => {
  positionCylinder();
  ScrollTrigger.refresh();
}, { once: true });


/* Recalculate cylinder geometry when its
   actual card width changes. */

const cylinderResizeObserver = new ResizeObserver(() => {
  positionCylinder();
  ScrollTrigger.refresh();
});

if (cylinderStage) {
  cylinderResizeObserver.observe(cylinderStage);
}

/* ==========================================
   PRICING — PRICE COUNTERS
========================================== */

$$(".price-counter").forEach(counter => {

  const finalPrice = Number(counter.dataset.price);

  const priceObject = { value: 0 };

  ScrollTrigger.create({

    trigger: counter,
    start: "top 85%",

    onEnter: () => {

      gsap.to(priceObject, {

        value: finalPrice,

        duration: 1.1,

        ease: "power2.out",

        onUpdate: () => {

          counter.textContent =
            formatNaira(Math.round(priceObject.value));

        }

      });

    },

    onLeaveBack: () => {

      gsap.killTweensOf(priceObject);

      priceObject.value = 0;
      counter.textContent = "₦0";

    }

  });

});


/* ==========================================
   PRICING PLAN BUTTONS
========================================== */

const enquiryOverlay = $("#enquiryOverlay");
const enquiryCategory = $("#enquiryCategory");
const enquiryPlan = $("#enquiryPlan");

const planOptions = {

  Basic: [
    "Starter Business Website",
    "Professional Business Website",
    "Advanced Business Website"
  ],

  Professional: [
    "Starter Business Website",
    "Professional Business Website",
    "Advanced Website or Web Application"
  ],

  "Custom Quote": [
    "Custom Web Application",
    "Larger Custom Project"
  ]

};


function updatePlanOptions(category, selectedPlan = "") {

  enquiryPlan.innerHTML = '<option value="">Select a plan</option>';

  (planOptions[category] || []).forEach(plan => {

    const option = document.createElement("option");

    option.value = plan;
    option.textContent = plan;

    if (plan === selectedPlan) {
      option.selected = true;
    }

    enquiryPlan.appendChild(option);

  });

}


enquiryCategory.addEventListener("change", () => {

  updatePlanOptions(enquiryCategory.value);

});


/* ==========================================
   MODAL OPEN / CLOSE
========================================== */

function openOverlay(overlay) {

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

}

function closeOverlay(overlay) {

  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

}


function openEnquiry(category = "", plan = "") {

  if (category) {

    enquiryCategory.value = category;

    updatePlanOptions(category, plan);

  }

  openOverlay(enquiryOverlay);

}


$("#openEnquiry").addEventListener("click", () => {
  openEnquiry();
});


$$(".plan-button").forEach(button => {

  button.addEventListener("click", () => {

    openEnquiry(
      button.dataset.category,
      button.dataset.plan
    );

  });

});


$("#customQuoteButton").addEventListener("click", () => {

  openEnquiry("Custom Quote", "Custom Web Application");

});


$$("[data-close]").forEach(button => {

  button.addEventListener("click", () => {

    const name = button.dataset.close;

    if (name === "enquiry") {
      closeOverlay(enquiryOverlay);
    }

  });

});


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeOverlay(enquiryOverlay);

  }

});


/* ==========================================
   ENQUIRY FORM — WHATSAPP
========================================== */

$("#enquiryForm").addEventListener("submit", event => {

  event.preventDefault();

  const form = new FormData(event.currentTarget);

  const name = form.get("name").trim();
  const contact = form.get("contact").trim();
  const category = form.get("category");
  const plan = form.get("plan");
  const projectTitle = form.get("projectTitle").trim();
  const description = form.get("description").trim();
  const requirements = form.get("requirements").trim();

  const message = [

    "Hello PixelPoint WebStudio,",

    "",

    "I would like to make a project enquiry.",

    "",

    "PROJECT ENQUIRY DETAILS",

    "Name: " + name,

    "Preferred Contact: " + contact,

    "Pricing Category: " + category,

    "Selected Plan: " + plan,

    "Project Name: " + projectTitle,

    "",

    "PROJECT DESCRIPTION",

    description,

    "",

    "ADDITIONAL REQUIREMENTS",

    requirements || "None provided.",

    "",

    "I look forward to discussing this project with you."

  ].join("\n");

  const whatsappURL =
    "https://wa.me/2348119163264?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  closeOverlay(enquiryOverlay);

});


/* ==========================================
   PIXELPOINT CAPABILITIES
   CARD GENERATION
========================================== */

const capabilityTrack = $("#capabilityTrack");
const capabilityViewport = $("#capabilityViewport");

const capabilityGlassEntries = [];

function createCapabilityCard(capability, index) {

  const article = document.createElement("article");

  article.className = "capability-card";

  const trigger = document.createElement("button");

  trigger.type = "button";
  trigger.className = "capability-card-trigger";

  trigger.setAttribute(
    "aria-label",
    "Explore " + capability.title
  );

  const media = document.createElement("div");

  media.className = "capability-card-media";

  const image = document.createElement("img");

  image.className = "capability-image";

  image.crossOrigin = "anonymous";
  image.loading = "lazy";
  image.decoding = "async";

  image.alt = capability.alt;

  const glassPanel = document.createElement("div");

  glassPanel.className = "capability-glass-panel";

  glassPanel.innerHTML = `
    <div class="capability-caption-content">

      <span class="capability-card-index">
        CAPABILITY ${String(index + 1).padStart(2, "0")}
      </span>

      <h3></h3>

      <p></p>

      <span class="capability-card-action">
        EXPLORE CAPABILITY <span>↗</span>
      </span>

    </div>
  `;

  $("h3", glassPanel).textContent = capability.title;

  $("p", glassPanel).textContent =
    capability.description;

  media.appendChild(image);

  trigger.append(media, glassPanel);

  article.appendChild(trigger);

  trigger.addEventListener("click", () => {

    openCapabilityDialog(capability, trigger);

  });

  image.src = capability.image;

  capabilityGlassEntries.push({

    image,
    panel: glassPanel,
    mesh: null,
    material: null,
    texture: null

  });

  return article;

}


function renderCapabilityCards() {

  capabilityTrack.innerHTML = "";

  capabilityGlassEntries.length = 0;

  capabilities.forEach((capability, index) => {

    capabilityTrack.appendChild(
      createCapabilityCard(capability, index)
    );

  });

}

renderCapabilityCards();


/* ==========================================
   CAPABILITY DETAIL DIALOG
========================================== */

const capabilityDialog = $("#capabilityDialog");

const capabilityDialogPanel =
  $(".capability-dialog-panel", capabilityDialog);

const capabilityDialogImage =
  $("#capabilityDialogImage");

const capabilityDialogEyebrow =
  $("#capabilityDialogEyebrow");

const capabilityDialogTitle =
  $("#capabilityDialogTitle");

const capabilityDialogDescription =
  $("#capabilityDialogDescription");

const capabilityDialogFeatures =
  $("#capabilityDialogFeatures");

let lastCapabilityTrigger = null;

function openCapabilityDialog(capability, trigger) {

  lastCapabilityTrigger = trigger;

  capabilityDialogImage.crossOrigin = "anonymous";

  capabilityDialogImage.src = capability.image;

  capabilityDialogImage.alt = capability.alt;

  capabilityDialogEyebrow.textContent =
    capability.eyebrow;

  capabilityDialogTitle.textContent =
    capability.title;

  capabilityDialogDescription.textContent =
    capability.description;

  capabilityDialogFeatures.innerHTML = "";

  capability.features.forEach(feature => {

    const item = document.createElement("li");

    item.textContent = feature;

    capabilityDialogFeatures.appendChild(item);

  });

  capabilityDialog.showModal();

  document.body.classList.add("modal-open");

  gsap.fromTo(
    capabilityDialogPanel,

    {
      opacity: 0,
      y: 24,
      scale: 0.96
    },

    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "power3.out"
    }

  );

}


function closeCapabilityDialog(afterClose) {

  if (!capabilityDialog.open) return;

  gsap.to(capabilityDialogPanel, {

    opacity: 0,
    y: 18,
    scale: 0.97,

    duration: 0.2,

    ease: "power2.in",

    onComplete: () => {

      if (capabilityDialog.open) {
        capabilityDialog.close();
      }

      if (typeof afterClose === "function") {
        afterClose();
      }

    }

  });

}


$("#closeCapabilityDialog").addEventListener(
  "click",
  () => closeCapabilityDialog()
);


capabilityDialog.addEventListener("click", event => {

  if (event.target === capabilityDialog) {

    closeCapabilityDialog();

  }

});


capabilityDialog.addEventListener("cancel", event => {

  event.preventDefault();

  closeCapabilityDialog();

});


capabilityDialog.addEventListener("close", () => {

  document.body.classList.remove("modal-open");

  if (
    lastCapabilityTrigger &&
    lastCapabilityTrigger.isConnected
  ) {

    lastCapabilityTrigger.focus();

  }

});


$("#capabilityDialogEnquiry").addEventListener("click", () => {

  closeCapabilityDialog(() => {

    openEnquiry(
      "Custom Quote",
      "Custom Web Application"
    );

  });

});


/* ==========================================
   THREE.JS LIQUID GLASS RENDERER
========================================== */

let capabilityRenderer = null;

let capabilityScene = null;

let capabilityCamera = null;

let capabilityGlassVisible = false;

let capabilityGlassActive = false;

const capabilityVertexShader = `

  varying vec2 vUv;

  void main() {

    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);

  }

`;


const capabilityFragmentShader = `

  uniform sampler2D uMap;

  uniform vec2 uPanelSize;

  uniform vec4 uUvRect;

  uniform float uTime;

  uniform float uRadius;

  uniform float uDistortion;

  uniform float uOpacity;

  varying vec2 vUv;


  float roundedBoxSDF(
    vec2 p,
    vec2 b,
    float r
  ) {

    vec2 q = abs(p) - b + r;

    return
      length(max(q, 0.0)) +
      min(max(q.x, q.y), 0.0) -
      r;

  }


  void main() {

    vec2 p =
      (vUv - 0.5) * uPanelSize;


    float distanceToEdge =
      roundedBoxSDF(
        p,
        uPanelSize * 0.5 - vec2(1.0),
        uRadius
      );


    float mask =
      1.0 - smoothstep(
        -1.2,
        1.2,
        distanceToEdge
      );


    if (mask <= 0.001) {

      discard;

    }


    float edgeGlow =
      1.0 - smoothstep(
        0.0,
        5.0,
        abs(distanceToEdge)
      );


    vec2 wave = vec2(

      sin(vUv.y * 18.0 + uTime * 0.35),

      cos(vUv.x * 14.0 - uTime * 0.28)

    );


    vec2 imageUV =
      uUvRect.xy +
      vUv * uUvRect.zw;


    vec2 distortedUV =
      imageUV +
      wave * uDistortion *
      (0.35 + edgeGlow);


    vec2 minimumUV =
      uUvRect.xy + vec2(0.001);


    vec2 maximumUV =
      uUvRect.xy +
      uUvRect.zw -
      vec2(0.001);


    distortedUV = clamp(
      distortedUV,
      minimumUV,
      maximumUV
    );


    float chromatic =
      0.0015 * edgeGlow;


    float redChannel = texture2D(

      uMap,

      clamp(
        distortedUV + vec2(chromatic, 0.0),
        minimumUV,
        maximumUV
      )

    ).r;


    vec4 base = texture2D(
      uMap,
      distortedUV
    );


    float blueChannel = texture2D(

      uMap,

      clamp(
        distortedUV - vec2(chromatic, 0.0),
        minimumUV,
        maximumUV
      )

    ).b;


    vec3 refractedColor = vec3(

      redChannel,

      base.g,

      blueChannel

    );


    float sheen = pow(

      max(
        0.0,
        1.0 - abs(vUv.y - 0.78) * 2.8
      ),

      5.0

    );


    vec3 glassColor = mix(

      refractedColor,

      vec3(0.91, 0.94, 0.98),

      0.30

    );


    glassColor += vec3(

      sheen * 0.10 +
      edgeGlow * 0.16

    );


    float alpha = mask * (

      0.48 +
      edgeGlow * 0.18 +
      sheen * 0.08

    ) * uOpacity;


    gl_FragColor = vec4(

      glassColor,

      alpha

    );

  }

`;


function createCapabilityGlassMesh(entry) {

  if (entry.mesh) return;

  if (!capabilityRenderer) return;

  if (!entry.image.naturalWidth) return;


  const texture = new THREE.Texture(entry.image);

  texture.colorSpace = THREE.SRGBColorSpace;

  texture.minFilter = THREE.LinearFilter;

  texture.magFilter = THREE.LinearFilter;

  texture.generateMipmaps = false;

  texture.needsUpdate = true;


  const material = new THREE.ShaderMaterial({

    uniforms: {

      uMap: {
        value: texture
      },

      uPanelSize: {
        value: new THREE.Vector2(1, 1)
      },

      uUvRect: {
        value: new THREE.Vector4(0, 0, 1, 1)
      },

      uTime: {
        value: 0
      },

      uRadius: {
        value: 24
      },


uDistortion: {
  value: window.matchMedia("(max-width: 650px)").matches
    ? 0.012
    : 0.006
},


      uOpacity: {
        value: 1
      }

    },

    vertexShader: capabilityVertexShader,

    fragmentShader: capabilityFragmentShader,

    transparent: true,

    depthTest: false,

    depthWrite: false

  });


  const geometry =
    capabilityGlassGeometry;

  const mesh = new THREE.Mesh(
    geometry,
    material
  );


  mesh.renderOrder = 10;

  capabilityScene.add(mesh);


  entry.texture = texture;

  entry.material = material;

  entry.mesh = mesh;

}


/* ==========================================
   THREE.JS INITIALISATION
========================================== */

const capabilityGlassGeometry =
  new THREE.PlaneGeometry(1, 1);



function resizeCapabilityRenderer() {

  if (!capabilityRenderer) return;


  const width = capabilityViewport.clientWidth;

  const height = capabilityViewport.clientHeight;


  if (!width || !height) return;


  const isMobile = window.matchMedia(
    "(max-width: 650px)"
  ).matches;


  capabilityRenderer.setPixelRatio(

    Math.min(
      window.devicePixelRatio || 1,
      isMobile ? 1 : 1.35
    )

  );


  capabilityRenderer.setSize(
    width,
    height,
    false
  );


  capabilityCamera.left = 0;

  capabilityCamera.right = width;

  capabilityCamera.top = 0;

  capabilityCamera.bottom = height;

  capabilityCamera.updateProjectionMatrix();

}




function initialiseCapabilityGlass() {

  try {

    const isMobile = window.matchMedia(
      "(max-width: 650px)"
    ).matches;


    capabilityRenderer = new THREE.WebGLRenderer({

      alpha: true,

      antialias: !isMobile,

      powerPreference: "low-power",

      failIfMajorPerformanceCaveat: false

    });


    capabilityRenderer.setClearColor(
      0x000000,
      0
    );


    capabilityRenderer.domElement.className =
      "capability-glass-renderer";


    capabilityViewport.appendChild(
      capabilityRenderer.domElement
    );


    capabilityScene = new THREE.Scene();


    capabilityCamera =
      new THREE.OrthographicCamera(
        0,
        1,
        0,
        1,
        0.1,
        100
      );


    capabilityCamera.position.z = 10;


    capabilityGlassActive = true;


    document.documentElement.classList.add(
      "webgl-glass-ready"
    );


    resizeCapabilityRenderer();


    capabilityGlassEntries.forEach(entry => {

      if (
        entry.image.complete &&
        entry.image.naturalWidth > 0
      ) {

        createCapabilityGlassMesh(entry);

      } else {

        entry.image.addEventListener(
          "load",
          () => {

            if (capabilityGlassActive) {

              createCapabilityGlassMesh(entry);

            }

          },
          { once: true }
        );

      }

    });


    capabilityRenderer.domElement.addEventListener(
      "webglcontextlost",
      event => {

        event.preventDefault();

        capabilityGlassActive = false;

        document.documentElement.classList.remove(
          "webgl-glass-ready"
        );

      }
    );


    capabilityRenderer.domElement.addEventListener(
      "webglcontextrestored",
      () => {

        window.location.reload();

      }
    );


    const glassObserver = new IntersectionObserver(
      entries => {

        capabilityGlassVisible =
          entries[0].isIntersecting;

      },
      {
        threshold: 0
      }
    );


    glassObserver.observe(capabilityViewport);


    if ("ResizeObserver" in window) {

      const capabilityObserver =
        new ResizeObserver(() => {

          resizeCapabilityRenderer();

        });

      capabilityObserver.observe(capabilityViewport);

    }


    gsap.ticker.add(renderCapabilityGlass);


  } catch (error) {

    console.warn(
      "Capability glass renderer unavailable. Using fallback.",
      error
    );

    capabilityGlassActive = false;

    document.documentElement.classList.remove(
      "webgl-glass-ready"
    );

  }

}



function renderCapabilityGlass(time) {

  if (!capabilityGlassActive) return;

  if (!capabilityGlassVisible) return;

  if (!capabilityRenderer) return;


  const viewportRect =
    capabilityViewport.getBoundingClientRect();


  for (const entry of capabilityGlassEntries) {

    if (!entry.mesh || !entry.material) continue;


    const panelRect =
      entry.panel.getBoundingClientRect();


    const imageRect =
      entry.image.getBoundingClientRect();


    if (
      panelRect.width <= 0 ||
      panelRect.height <= 0 ||
      panelRect.bottom < viewportRect.top ||
      panelRect.top > viewportRect.bottom
    ) {

      entry.mesh.visible = false;

      continue;

    }


    entry.mesh.visible = true;


    const panelX =
      panelRect.left -
      viewportRect.left +
      panelRect.width / 2;


    const panelY =
      panelRect.top -
      viewportRect.top +
      panelRect.height / 2;


    entry.mesh.position.set(
      panelX,
      panelY,
      0
    );


    entry.mesh.scale.set(
      panelRect.width,
      panelRect.height,
      1
    );


    const naturalWidth =
      entry.image.naturalWidth;

    const naturalHeight =
      entry.image.naturalHeight;


    if (!naturalWidth || !naturalHeight) {

      entry.mesh.visible = false;

      continue;

    }


    const coverScale = Math.max(

      imageRect.width / naturalWidth,

      imageRect.height / naturalHeight

    );


    const renderedWidth =
      naturalWidth * coverScale;


    const renderedHeight =
      naturalHeight * coverScale;


    const cropX =
      (renderedWidth - imageRect.width) / 2;


    const cropY =
      (renderedHeight - imageRect.height) / 2;


    const panelLeft =
      panelRect.left -
      imageRect.left +
      cropX;


    const panelTop =
      panelRect.top -
      imageRect.top +
      cropY;


    const uvX =
      panelLeft / renderedWidth;


    const uvWidth =
      panelRect.width / renderedWidth;


    const uvTop =
      panelTop / renderedHeight;


    const uvHeight =
      panelRect.height / renderedHeight;


    const uvY =
      1 - (uvTop + uvHeight);


    entry.material.uniforms.uUvRect.value.set(

      uvX,

      uvY,

      uvWidth,

      uvHeight

    );


    entry.material.uniforms.uPanelSize.value.set(

      panelRect.width,

      panelRect.height

    );


    entry.material.uniforms.uRadius.value =
      Math.min(28, panelRect.width * 0.06);


    entry.material.uniforms.uTime.value =
      time || 0;

  }


  capabilityRenderer.render(
    capabilityScene,
    capabilityCamera
  );

}


initialiseCapabilityGlass();


window.addEventListener("resize", () => {

  resizeCapabilityRenderer();

});




/* ==========================================
   SMOOTH HORIZONTAL CAPABILITY SCROLL
========================================== */

const capabilityScrollDistance = () => {
  return Math.max(
    0,
    capabilityTrack.scrollWidth -
    capabilityViewport.clientWidth
  );
};

let capabilityScrollTween = null;

function setupCapabilityScroll() {

  if (capabilityScrollTween) {
    capabilityScrollTween.scrollTrigger?.kill();
    capabilityScrollTween.kill();
    capabilityScrollTween = null;
  }

  if (prefersReducedMotion) return;

  const distance = capabilityScrollDistance();

  // Do not create a pin if the cards do not overflow.
  if (distance <= 0) return;

  capabilityScrollTween = gsap.to(capabilityTrack, {

    x: () => -capabilityScrollDistance(),

    ease: "none",

    scrollTrigger: {

      trigger: capabilityViewport,

      start: "top top",

      end: () => "+=" + Math.max(
        1,
        capabilityScrollDistance()
      ),

      pin: true,

      pinSpacing: true,

      // Move the pinned element outside clipped ancestors.
      pinReparent: true,

      scrub: 0.6,

      anticipatePin: 1,

      invalidateOnRefresh: true,

      fastScrollEnd: false

    }

  });

}


// Initialise once after the page has loaded.
window.addEventListener("load", () => {

  setupCapabilityScroll();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  });

});


// Recalculate measurements without destroying the animation.
let capabilityRefreshTimer;

window.addEventListener("resize", () => {

  clearTimeout(capabilityRefreshTimer);

  capabilityRefreshTimer = setTimeout(() => {

    ScrollTrigger.refresh();

  }, 300);

});


/* ==========================================
   END CAPABILITIES SECTION
========================================== */



/* ==========================================
   PROCESS TIMELINE
========================================== */

const processSteps = $$(".process-step");
const timelineProgress = $("#timelineProgress");

if (!prefersReducedMotion) {

  processSteps.forEach((step, index) => {

    ScrollTrigger.create({

      trigger: step,

      start: "top 70%",
      end: "bottom 50%",

      onEnter: () => step.classList.add("active"),

      onEnterBack: () => step.classList.add("active"),

      onLeaveBack: () => step.classList.remove("active")

    });

  });



// HOW WE WORK — SCROLL PROGRESS LINE

gsap.set(timelineProgress, {
  height: "0%"
});

gsap.to(timelineProgress, {
  height: "100%",
  ease: "none",

  scrollTrigger: {
    trigger: ".process-timeline",
    start: "top 65%",
    end: "bottom 65%",
    scrub: 0.5,
    invalidateOnRefresh: true
  }
});


}


/* ==========================================
   DRAGGABLE ID BADGE

   Pointer events are used for touch and mouse.
   The strap follows the badge position.
========================================== */

const badge = $("#idBadge");
const lanyardPath = $("#lanyardPath");

let draggingBadge = false;

let startX = 0;
let startY = 0;

let badgeX = 0;
let badgeY = 0;

let currentX = 0;
let currentY = 0;

let previousX = 0;
let previousY = 0;


function updateLanyard(x, y) {

  const centerX = 150 + x * 0.5;
  const endX = 150 + x * 0.5;

  const endY = Math.max(145, 150 + y * 0.5);

  const curveX = 150 + x * 0.25;

  lanyardPath.setAttribute(
    "d",
    `M150 0 C${curveX} 75 ${endX} 90 ${endX} ${endY}`
  );

}


badge.addEventListener("pointerdown", event => {

  draggingBadge = true;

  badge.setPointerCapture(event.pointerId);

  startX = event.clientX;
  startY = event.clientY;

  previousX = currentX;
  previousY = currentY;

  badge.style.transition = "none";

});


badge.addEventListener("pointermove", event => {

  if (!draggingBadge) return;

  const movementX = event.clientX - startX;
  const movementY = event.clientY - startY;

  currentX = Math.max(-95, Math.min(95, previousX + movementX));
  currentY = Math.max(-45, Math.min(65, previousY + movementY));

  badge.style.transform =
    `translate(${currentX}px, ${currentY}px) rotate(${currentX * 0.035 - 3}deg)`;

  updateLanyard(currentX, currentY);

});


function releaseBadge() {

  if (!draggingBadge) return;

  draggingBadge = false;

  gsap.to(
    { x: currentX, y: currentY },
    {
      x: 0,
      y: 0,
      duration: 1.1,
      ease: "elastic.out(1, 0.5)",

      onUpdate: function () {

        currentX = this.targets()[0].x;
        currentY = this.targets()[0].y;

        badge.style.transform =
          `translate(${currentX}px, ${currentY}px) rotate(${currentX * 0.035 - 3}deg)`;

        updateLanyard(currentX, currentY);

      }

    }
  );

  previousX = 0;
  previousY = 0;

}


badge.addEventListener("pointerup", releaseBadge);
badge.addEventListener("pointercancel", releaseBadge);


/* ==========================================
   SECTION REVEALS
========================================== */

if (!prefersReducedMotion) {

  $$(".section-heading").forEach(heading => {

    gsap.from(heading.children, {

      y: 25,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,

      scrollTrigger: {

        trigger: heading,
        start: "top 82%"

      }

    });

  });

}


/* ==========================================
   REFRESH SCROLLTRIGGER AFTER MEDIA LOAD
========================================== */

window.addEventListener("load", () => {

  setTimeout(() => {

    ScrollTrigger.refresh();

  }, 500);

});


/* ==========================================
   FINAL INITIALISATION
========================================== */

console.log("PixelPoint WebStudio website initialised.");

console.log(
  "PixelPoint capabilities configured:",
  capabilities.length
);


window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  });
});
