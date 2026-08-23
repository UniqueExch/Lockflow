"use client";

export default function TrackingError({ error }: { error: Error }) {
  return <p className="text-danger">{error.message}</p>;
}
