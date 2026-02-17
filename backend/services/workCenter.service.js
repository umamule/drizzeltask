import * as workCenterFactory from "../factory/workCenter.factory.js";

export const createWorkCenter = async (data) => {
  if (!data.plantId) throw new Error("plantId required");
  if (!data.depId) throw new Error("depId required");
  if (!data.costCenterId) throw new Error("costCenterId required");

  if (!data.workName || data.workName.trim() === "") {
    throw new Error("workName required");
  }

  try {
    const result = await workCenterFactory.createWorkCenter(data);
    return result[0];
  } catch (error) {
    // Handle unique constraint violation for work_code
    if (error.code === '23505') {
      if (error.constraint?.includes('work_code')) {
        throw new Error("Work center code already exists");
      }
    }
    // Re-throw the original error if it's not a specific case we handle
    throw error;
  }
};

export const getAllWorkCenters = async (search, page, limit) => {
  return workCenterFactory.getWorkCenters(search, page, limit);
};

export const getWorkCenterById = async (id) => {
  if (!id) throw new Error("WorkCenter ID required");
  return workCenterFactory.getWorkCenterById(id);
};

export const updateWorkCenter = async (id, data) => {
  const updated = await workCenterFactory.updateWorkCenter(id, data);
  return updated[0] || null;
};

export const deleteWorkCenter = async (id) => {
  return workCenterFactory.deleteWorkCenter(id);
};
