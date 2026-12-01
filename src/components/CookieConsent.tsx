import React from "react";

const ConsentMessage: React.FC = () => (
  <p>
    This website uses cookies. By continuing to use our site, you agree to our
    use of cookies.
  </p>
);

const cookieName = "accepted-cookies";

const CookieConsent: React.FC = () => {
  const [showWarning] = React.useState(() => {
    if (typeof document === "undefined") {
      return false;
    }

    const hasCookie =
      document.cookie
        .split(";")
        .filter(item => item.indexOf(`${cookieName}=`) >= 0).length > 0;
    return !hasCookie;
  });
  React.useEffect(() => {
    if (typeof document !== "undefined" && showWarning) {
      // eslint-disable-next-line functional/immutable-data
      document.cookie = `${cookieName}=1`;
    }
  }, [showWarning]);
  return showWarning ? <ConsentMessage /> : null;
};

export default CookieConsent;
