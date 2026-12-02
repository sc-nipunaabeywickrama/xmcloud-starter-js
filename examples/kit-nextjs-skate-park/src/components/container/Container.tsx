import React, { JSX } from 'react';
import componentMap from '.sitecore/component-map';
import { AppPlaceholder } from "@sitecore-content-sdk/nextjs";
import { ContainerProps } from './container.props';

const Container = ({
  params,
  rendering,
  page,
}: ContainerProps): JSX.Element => {
  const {
    styles,
    RenderingIdentifier: id,
    BackgroundImage: backgroundImage,
    DynamicPlaceholderId,
  } = params;
  const phKey = `container-${DynamicPlaceholderId}`;

  // Extract the mediaurl from rendering parameters
  const mediaUrlPattern = new RegExp(/mediaurl=\"([^"]*)\"/, "i");

  let backgroundStyle: { [key: string]: string } = {};

  if (backgroundImage && backgroundImage.match(mediaUrlPattern)) {
    const mediaUrl = backgroundImage.match(mediaUrlPattern)?.[1] || "";

    backgroundStyle = {
      backgroundImage: `url('${mediaUrl}')`,
    };
  }

  return (
    <section className={`component container-default ${styles}`} id={id}>
      <div className="component-content" style={backgroundStyle}>
        <div className="row">
          <AppPlaceholder
            name={phKey}
            rendering={rendering}
            page={page}
            componentMap={componentMap}
          />
        </div>
      </div>
    </section>
  );
};

const FULL_WIDTH_CLASS = 'container-fullwidth';

export const Default = ({ params, rendering, page }: ContainerProps): JSX.Element => {
  const styles = params?.styles?.split(' ');

  return styles?.includes('container') ? (
    <div className="container-wrapper">
      <Container params={params} rendering={rendering} page={page} />
    </div>
  ) : (
    <Container params={params} rendering={rendering} page={page} />
  );
};

export const FullWidth = ({ params, rendering, page }: ContainerProps): JSX.Element => {
  const styleTokens = params?.styles?.split(' ').filter(Boolean) ?? [];
  const styles = styleTokens.includes(FULL_WIDTH_CLASS)
    ? styleTokens.join(' ')
    : [...styleTokens, FULL_WIDTH_CLASS].join(' ');

  return <Container params={{ ...params, styles }} rendering={rendering} page={page} />;
};

const TWO_COLUMN_CLASSES = ['container-two-columns', 'container-gray-background'];

export const TwoColumnGray = ({ params, rendering, page }: ContainerProps): JSX.Element => {
  const {
    styles,
    RenderingIdentifier: id,
    BackgroundImage: backgroundImage,
    DynamicPlaceholderId,
  } = params;
  const mediaUrlPattern = new RegExp(/mediaurl=\"([^"]*)\"/, 'i');
  const mediaUrl = backgroundImage?.match(mediaUrlPattern)?.[1];
  const backgroundStyle = mediaUrl ? { backgroundImage: `url('${mediaUrl}')` } : {};
  const styleTokens = [...TWO_COLUMN_CLASSES, ...(styles?.split(' ').filter(Boolean) ?? [])];
  const className = ['component', 'container-default', ...styleTokens]
    .filter((token, index, tokens) => tokens.indexOf(token) === index)
    .join(' ');

  return (
    <section className={className} id={id}>
      <div className="component-content" style={backgroundStyle}>
        <div className="container-two-columns-row">
          {['1', '2'].map((column) => (
            <div key={column} className="container-two-columns-column">
              <AppPlaceholder
                name={`container-${DynamicPlaceholderId}-${column}`}
                rendering={rendering}
                page={page}
                componentMap={componentMap}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};