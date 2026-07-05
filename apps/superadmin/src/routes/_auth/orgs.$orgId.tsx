import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/orgs/$orgId')({
  component: () => (
    <div style={{ padding: 24 }}>
      Organization detail — page under reconstruction
    </div>
  ),
})
