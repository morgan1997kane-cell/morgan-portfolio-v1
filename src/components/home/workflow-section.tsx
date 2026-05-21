import { HOME_WORKFLOW_STEPS } from "@/lib/home-workflow";

export function WorkflowSection() {
  return (
    <section className="home-workflow" aria-label="Visual direction workflow">
      <div className="home-section-heading">
        <h2>{"\u521b\u4f5c\u6d41\u7a0b"}</h2>
        <p>Visual Direction Workflow</p>
      </div>

      <div className="home-workflow__steps">
        {HOME_WORKFLOW_STEPS.map((step) => (
          <article className="home-workflow__step" key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p className="home-workflow__label">{step.label}</p>
            <p className="home-workflow__description">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
