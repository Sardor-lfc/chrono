"use client";

import { useState, useEffect } from "react";
import { fetchProjects, fetchProjectClients } from "@/lib/api/projects/projectsApi";
import { PROJECTS, CLIENTS } from "../../lib/constants";

// these lists only fill dropdowns, so failures fall back to defaults without a toast
const QUIET = { showToast: false, maxRetries: 0 };

const uniqueNames = (values: (string | undefined)[]) =>
  [...new Set(values)].filter(Boolean) as string[];

export const useProjectOptions = () => {
  const [projects, setProjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects(QUIET)
      .then(data => setProjects(uniqueNames(data.map(p => p.name))))
      .catch(() => setProjects(PROJECTS))
      .finally(() => setLoading(false));
  }, []);

  return { projects, loading };
};

// tries the clients endpoint first, then pulls client names out of the projects
export const useClientOptions = () => {
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setClients((await fetchProjectClients(QUIET)).filter(Boolean));
      } catch {
        try {
          const projects = await fetchProjects(QUIET);
          setClients(uniqueNames(projects.map(p => p.client)));
        } catch {
          setClients(CLIENTS);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { clients, loading };
};
