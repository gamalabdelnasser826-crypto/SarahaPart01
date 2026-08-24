export const successResponse = ({
  res,
  status = 200,
  message = "Done",
  data = undefined,
}) => {
  return res.json({
    status,
    message,
    data,
  });
};
