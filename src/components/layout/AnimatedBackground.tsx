export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="molecule-bg-layer">
        <div className="molecule-bg-node molecule-bg-node--1" />
        <div className="molecule-bg-node molecule-bg-node--2" />
        <div className="molecule-bg-node molecule-bg-node--3" />
        <div className="molecule-bg-node molecule-bg-node--4" />
        <div className="molecule-bg-node molecule-bg-node--5" />
        <div className="molecule-bg-node molecule-bg-node--6" />
        <div className="molecule-bg-node molecule-bg-node--7" />
        <div className="molecule-bg-node molecule-bg-node--8" />
        <div className="molecule-bg-node molecule-bg-node--9" />
        <div className="molecule-bg-node molecule-bg-node--10" />
        <div className="molecule-bg-link molecule-bg-link--1" />
        <div className="molecule-bg-link molecule-bg-link--2" />
        <div className="molecule-bg-link molecule-bg-link--3" />
        <div className="molecule-bg-link molecule-bg-link--4" />
        <div className="molecule-bg-link molecule-bg-link--5" />
        <div className="molecule-bg-link molecule-bg-link--6" />
        <div className="molecule-bg-link molecule-bg-link--7" />
      </div>
      <div className="animated-bg-orb animated-bg-orb--one" />
      <div className="animated-bg-orb animated-bg-orb--two" />
      <div className="animated-bg-orb animated-bg-orb--three" />
      <div className="animated-bg-grid" />
      <div className="animated-bg-vignette" />
    </div>
  );
}
