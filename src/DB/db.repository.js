export const findOne = async ({
  model,
  filters = {},
  select = "",
  populate = false,
  populateField = "",
}) => {
  let result;
  if (populate) {
    result = await model
      .findOne(filters)
      .select(select)
      .populate(populateField);
  }
  result = await model.findOne(filters).select(select);
  return result;
};

export const findOneById = async ({
  model,
  id,
  select = "",
  populate = false,
  populateField = "",
}) => {
  let result;
  if (populate) {
    result = await model.findById(id).select(select).populate(populateField);
  }
  result = await model.findById(id).select(select);
  return result;
};

export const create = async ({ model, data, options = {} }) => {
  const [result] = await model.create([data], options);
  return result;
};
