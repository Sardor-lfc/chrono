"use client";

import { useState, useEffect } from "react";
import { authFetch } from "@/lib/api/fetchWithRetry";
import { PROJECTS, CLIENTS } from "../../lib/constants";

// hook to fetch projects from API
// used in project entry form and task entry form
export const useProjectOptions = () => {
  const [projects, setProjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await authFetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`
        );
        if (response.ok) {
          const data = await response.json();
          const names = [...new Set(data.map((p: any) => p.name))].filter(Boolean) as string[];
          setProjects(names);
        } else {
          setProjects(PROJECTS);
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error);
        setProjects(PROJECTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return { projects, loading };
};

// hook to fetch clients from API
// tries projects/clients endpoint first, then falls back to extracting from projects
export const useClientOptions = () => {
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        // try dedicated clients endpoint first
        const response = await authFetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/projects/clients`
        );

        if (response.ok) {
          const data = await response.json();
          setClients(data.filter(Boolean));
        } else {
          // fallback: get clients from projects
          const projectsRes = await authFetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/projects?paginated=false`
          );
          if (projectsRes.ok) {
            const projects = await projectsRes.json();
            const names = [...new Set(projects.map((p: any) => p.client))].filter(Boolean) as string[];
            setClients(names);
          } else {
            setClients(CLIENTS);
          }
        }
      } catch (error) {
        console.error('Failed to fetch clients:', error);
        setClients(CLIENTS);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return { clients, loading };
};
