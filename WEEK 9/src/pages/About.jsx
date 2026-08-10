function About() {
  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-sage">
        Who's behind the board
      </p>
      <h1 className="mb-6 font-display text-3xl font-bold text-ink">About CommunityHub</h1>
      <div className="space-y-4 font-body leading-relaxed text-ink/80">
        <p>
          CommunityHub started as one corkboard outside a corner store — flyers
          for lost pets, garage sales, and the occasional lonely mitten. This
          site is that same board, just one that doesn't blow away in the rain.
        </p>
        <p>
          Anyone on the street can pin a notice. No accounts, no algorithms —
          just neighbors keeping each other in the loop. This build is a
          learning project: notices you read come from a public sample API,
          and notices you post are saved locally on your own device.
        </p>
        <p>
          Built with React, React Router, and a small library of shared
          components — a class project turned neighborhood watch.
        </p>
      </div>
    </div>
  );
}

export default About;
