import { useState } from "react";

const labelFor = (key) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (character) => character.toUpperCase());

const clone = (value) => JSON.parse(JSON.stringify(value));

const ContentTreeEditor = ({ data, onChange }) => {
  const [uploadingPath, setUploadingPath] = useState("");
  const [uploadError, setUploadError] = useState("");

  const changeAtPath = (path, value) => {
    const updated = clone(data);
    let current = updated;
    for (const segment of path.slice(0, -1)) {
      current = current[segment];
    }
    current[path[path.length - 1]] = value;
    onChange(updated);
  };

  const renderNode = (value, key, path) => {
    if (Array.isArray(value)) {
      return (
        <section className="content-tree-array" key={path.join(".")}>
          <div className="content-tree-heading">
            <h3>{labelFor(key)}</h3>
            <button
              className="dashboard-secondary-button"
              type="button"
              onClick={() => {
                const template = value[0];
                if (template !== undefined) {
                  const item = clone(template);
                  if (path.join(".") === "modes") {
                    const ids = new Set(value.map((mode) => mode.id));
                    let suffix = value.length + 1;
                    while (ids.has(`mode-${suffix}`)) suffix += 1;
                    item.id = `mode-${suffix}`;
                    item.title = "New Profile";
                  }
                  changeAtPath(path, [...value, item]);
                }
              }}
              disabled={value.length === 0}
              title={value.length === 0 ? "Add an item after adding a template item." : undefined}
            >
              Add {labelFor(key).replace(/s$/, "")}
            </button>
          </div>

          {value.map((item, index) => {
            const itemPath = [...path, index];
            return (
              <article className="content-tree-item" key={itemPath.join(".")}>
                <div className="content-tree-item-heading">
                  <strong>
                    {typeof item === "object" && item !== null
                      ? item.title ||
                        item.name ||
                        `${labelFor(key).replace(/s$/, "")} ${index + 1}`
                      : `${labelFor(key).replace(/s$/, "")} ${index + 1}`}
                  </strong>
                  <div className="dashboard-row-actions">
                    <button
                      className="dashboard-secondary-button"
                      type="button"
                      aria-label={`Move ${labelFor(key)} item up`}
                      disabled={index === 0}
                      onClick={() => {
                        const updated = [...value];
                        [updated[index - 1], updated[index]] = [
                          updated[index],
                          updated[index - 1],
                        ];
                        changeAtPath(path, updated);
                      }}
                    >
                      ↑
                    </button>
                    <button
                      className="dashboard-secondary-button"
                      type="button"
                      aria-label={`Move ${labelFor(key)} item down`}
                      disabled={index === value.length - 1}
                      onClick={() => {
                        const updated = [...value];
                        [updated[index + 1], updated[index]] = [
                          updated[index],
                          updated[index + 1],
                        ];
                        changeAtPath(path, updated);
                      }}
                    >
                      ↓
                    </button>
                    <button
                      className="dashboard-delete-button"
                      type="button"
                      disabled={
                        value.length <= 1 ||
                        (path.join(".") === "modes" &&
                          ["operator", "leader"].includes(item.id))
                      }
                      onClick={() =>
                        changeAtPath(
                          path,
                          value.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
                {renderNode(item, key, itemPath)}
              </article>
            );
          })}
        </section>
      );
    }

    if (value && typeof value === "object") {
      return (
        <fieldset className="content-tree-object" key={path.join(".")}>
          <legend>{labelFor(key)}</legend>
          {Object.entries(value).map(([childKey, childValue]) =>
            renderNode(childValue, childKey, [...path, childKey]),
          )}
        </fieldset>
      );
    }

    const isImage = /image|photo|logo/i.test(key);
    const isColor = /color/i.test(key) && /^#[\da-f]{6}$/i.test(value);
    const id = `content-${path.join("-")}`;

    return (
      <div className="content-tree-field" key={path.join(".")}>
        <label htmlFor={id}>{labelFor(key)}</label>
        {typeof value === "number" ? (
          <input
            id={id}
            type="number"
            value={value}
            onChange={(event) => changeAtPath(path, Number(event.target.value))}
          />
        ) : isColor ? (
          <input
            id={id}
            className="dashboard-color-input"
            type="color"
            value={value}
            onChange={(event) => changeAtPath(path, event.target.value)}
          />
        ) : /description|intro/i.test(key) ? (
          <textarea
            id={id}
            rows="3"
            value={value ?? ""}
            onChange={(event) => changeAtPath(path, event.target.value)}
          />
        ) : (
          <input
            id={id}
            value={value ?? ""}
            readOnly={key === "id"}
            title={key === "id" ? "This identifier keeps related content connected." : undefined}
            onChange={(event) => changeAtPath(path, event.target.value)}
          />
        )}
        {isImage && (
          <span className="content-image-tools">
            {value && <img src={value} alt="" className="content-image-preview" />}
            <label className="content-image-upload">
              {uploadingPath === path.join(".") ? "Uploading..." : "Upload image"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                disabled={Boolean(uploadingPath)}
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  setUploadingPath(path.join("."));
                  setUploadError("");
                  try {
                    const base64 = await new Promise((resolve, reject) => {
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === "string") {
                          resolve(reader.result.split(",")[1]);
                        } else {
                          reject(new Error("Could not read the selected image."));
                        }
                      };
                      reader.onerror = () =>
                        reject(new Error("Could not read the selected image."));
                      reader.readAsDataURL(file);
                    });
                    const response = await fetch("/__assets/upload", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: file.name,
                        type: file.type,
                        data: base64,
                      }),
                    });
                    const result = await response.json();
                    if (!response.ok) {
                      throw new Error(result.error || "The image could not be uploaded.");
                    }
                    changeAtPath(path, result.path);
                  } catch (error) {
                    setUploadError(error.message);
                  } finally {
                    setUploadingPath("");
                    event.target.value = "";
                  }
                }}
              />
            </label>
          </span>
        )}
        {uploadError && isImage && (
          <span className="dashboard-error" role="alert">{uploadError}</span>
        )}
      </div>
    );
  };

  return (
    <div className="content-tree-editor">
      {Object.entries(data).map(([key, value]) => renderNode(value, key, [key]))}
    </div>
  );
};

export default ContentTreeEditor;
