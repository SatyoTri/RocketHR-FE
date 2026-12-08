import { api } from '@/boot/axios';
import type { OrganizationTreeNode } from './organization';

interface OrganizationTreeResponse<T> {
  statusCode: number;
  status: string;
  message: string;
  data: T;
}

const structureEndpoint = '/api/hcadmin/organization-structure';

const normalizeNode = (node: OrganizationTreeNode): OrganizationTreeNode => {
  const code = node.code ?? node.organizationCode ?? null;
  return {
    ...node,
    code,
    organizationCode: node.organizationCode ?? code,
    children: (node.children ?? []).map(normalizeNode),
  };
};

export const getOrganizationTree = async (
  companyId: string | null,
  activeOnly: boolean
): Promise<OrganizationTreeNode[]> => {
  const response = await api.get<OrganizationTreeResponse<OrganizationTreeNode[]>>(
    `${structureEndpoint}/tree`,
    {
      params: {
        ...(companyId ? { companyId } : {}),
        activeOnly,
      },
    }
  );
  const nodes = response.data;
  if (!Array.isArray(nodes)) {
    throw new Error(
      response.message || 'Invalid organization tree response.'
    );
  }
  return nodes.map(normalizeNode);
};

export const getOrganizationSubtree = async (
  organizationId: string,
  activeOnly: boolean
): Promise<OrganizationTreeNode> => {
  const response = await api.get<
    OrganizationTreeResponse<OrganizationTreeNode | null>
  >(
    `${structureEndpoint}/${encodeURIComponent(organizationId)}/subtree`,
    { params: { activeOnly } }
  );
  const node = response.data;
  if (!node || Array.isArray(node)) {
    throw new Error(
      response.message || 'Invalid organization subtree response.'
    );
  }
  return normalizeNode(node);
};
