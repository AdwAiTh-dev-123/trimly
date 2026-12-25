const isHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const ALIAS_REGEX = /^[a-zA-Z0-9_-]+$/;

export const validateCreateUrl = (req) => {
  const errors = [];
  const { originalUrl, customAlias } = req.body || {};

  if (typeof originalUrl !== "string" || originalUrl.trim() === "") {
    errors.push({
      field: "originalUrl",
      message: "originalUrl is required and cannot be empty",
    });
  } else if (!isHttpUrl(originalUrl.trim())) {
    errors.push({
      field: "originalUrl",
      message: "originalUrl must be a valid http or https URL",
    });
  } else {
    req.body.originalUrl = originalUrl.trim();
  }

  if (customAlias !== undefined && customAlias !== "") {
    if (typeof customAlias !== "string") {
      errors.push({
        field: "customAlias",
        message: "Custom Alias must me a string",
      });
    } else {
      const trimmedAlias = customAlias.trim();

      if (trimmedAlias.length < 3 || trimmedAlias.length > 20) {
        errors.push({
          field: "customAlias",
          message: "Custom Alias must be between 3 and 20 characters",
        });
      } else if (!ALIAS_REGEX.test(trimmedAlias)) {
        errors.push({
          field: "customAlias",
          message:
            "Custom Alias can only contain letters,numbers,hyphens, and underscores",
        });
      } else {
        req.body.customAlias = trimmedAlias;
      }
    }
  } else if (req.body && "customAlias" in req.body) {
    delete req.body.customAlias;
  }
  return errors;
};
