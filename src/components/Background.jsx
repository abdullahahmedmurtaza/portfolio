import GhostFibers from './GhostFibers';
function Background() {
    return (
        <>
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GhostFibers
    glowColor="#502980"
    layers={3}
    twist={1.6}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro
    mouseInteraction
    lineColor="#ffffff"
    secondaryColor="#422dd4"
    gradient="depth"
    waves={1}
    volume={0.7}
    spread={1.25}
    scale={1}
    rotation={18}
    perspective={0.2}
    density={1.6}
    thickness={1}
    tips={0}
    foldGlow={1.3}
    speed={0.5}
    flow={0.4}
    rollSpeed={0.15}
    focusDepth={0}
    particles={0.5}
    sparkle={0.5}
    glow={0.8}
    brightness={1}
    vignette={0.3}
    grain={0.06}
    mouseStrength={1}
    pulseOnClick
    lightMode
/>
</div>
        </>
    )
}
export default Background;
