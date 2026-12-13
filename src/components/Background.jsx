import GhostFibers from "./GhostFibers";

function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 h-screen w-screen overflow-hidden"
    >
      <GhostFibers
        glowColor="#502980"
        secondaryColor="#422dd4"
        lineColor="#ffffff"
        gradient="depth"
        fiberStyle="dots"
        layers={3}
        waves={1}
        twist={1.6}
        volume={0.7}
        spread={1.25}
        scale={1}
        rotation={18}
        perspective={0.2}
        threads={72}
        density={1.6}
        thickness={1}
        tips={0}
        foldGlow={1.3}
        speed={0.5}
        flow={0.4}
        rollSpeed={0.15}
        depthOfField={0.85}
        focusDepth={0}
        particles={0.5}
        sparkle={0.5}
        glow={0.8}
        brightness={1}
        vignette={0.3}
        grain={0.06}
        hoverEffect="focus"
        mouseStrength={1}
        mouseInteraction={true}
        pulseOnClick={true}
        intro
        lightMode={false}
      />
    </div>
  );
}

export default Background;