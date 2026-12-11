import { Resend } from "resend";
import {
  projectFeatureOptions,
  projectTimelineOptions,
  projectTypeOptions,
  type ProjectBlueprint,
  type ProjectFeature,
} from "@/lib/project-scope";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOption<const Options extends readonly string[]>(
  value: unknown,
  options: Options,
): value is Options[number] {
  return typeof value === "string" && options.some((option) => option === value);
}

function isProjectFeature(value: unknown): value is ProjectFeature {
  return isOption(value, projectFeatureOptions);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return Response.json(
      { error: "Your project brief is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The project brief must be valid JSON." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "The project brief is incomplete." }, { status: 400 });
  }

  const projectTypeValue = payload.projectType;
  const featureValues = payload.features;
  const timelineValue = payload.timeline;
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const vision = typeof payload.vision === "string" ? payload.vision.trim() : "";

  if (!isOption(projectTypeValue, projectTypeOptions)) {
    return Response.json({ error: "Choose a valid project type." }, { status: 400 });
  }
  if (!Array.isArray(featureValues)) {
    return Response.json({ error: "Choose valid project features." }, { status: 400 });
  }
  const features = featureValues.filter(isProjectFeature);
  if (features.length !== featureValues.length) {
    return Response.json({ error: "Choose valid project features." }, { status: 400 });
  }
  if (new Set(features).size !== features.length) {
    return Response.json({ error: "Project features must not be repeated." }, { status: 400 });
  }
  if (!isOption(timelineValue, projectTimelineOptions)) {
    return Response.json({ error: "Choose a valid project timeline." }, { status: 400 });
  }
  if (!name || name.length > 100) {
    return Response.json({ error: "Enter a name of 1–100 characters." }, { status: 400 });
  }
  if (!isEmail(email) || email.length > 254) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!vision || vision.length > 3000) {
    return Response.json(
      { error: "Describe your idea in 1–3,000 characters." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error(
      "Project blueprint email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.",
    );
    return Response.json(
      {
        error:
          "Email delivery is not configured yet. Please email rimlashehad@gmail.com directly.",
      },
      { status: 503 },
    );
  }

  const blueprint: ProjectBlueprint = {
    projectType: projectTypeValue,
    features,
    timeline: timelineValue,
    name,
    email,
    vision,
  };

  const message = [
    "New project blueprint",
    "",
    `Name: ${blueprint.name}`,
    `Email: ${blueprint.email}`,
    `Project type: ${blueprint.projectType}`,
    `Must-have features: ${
      blueprint.features.length > 0
        ? blueprint.features.join(", ")
        : "None selected — open to recommendations"
    }`,
    `Timeline: ${blueprint.timeline}`,
    "",
    "Project vision:",
    blueprint.vision,
  ].join("\n");

  const resend = new Resend(apiKey);
  let result: Awaited<ReturnType<typeof resend.emails.send>>;
  try {
    result = await resend.emails.send({
      from,
      to: "rimlashehad@gmail.com",
      replyTo: blueprint.email,
      subject: `Project blueprint: ${blueprint.projectType}`,
      text: message,
    });
  } catch (error) {
    console.error(
      "Resend request failed:",
      error instanceof Error ? error.message : "Unknown provider error",
    );
    return Response.json(
      { error: "We couldn't send your blueprint right now. Please try again shortly." },
      { status: 502 },
    );
  }

  if (result.error) {
    console.error("Resend rejected the project blueprint:", result.error.message);
    return Response.json(
      { error: "We couldn't send your blueprint right now. Please try again shortly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
