import React from 'react';
import PropTypes from "prop-types";
import styled from "styled-components";
import GooglMapReact from "google-map-react";

const Wrapper = styled.main`
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 2px;
  border-radius: 10px;
  background-color: #e5e3de ;
  border: 1px solid #e5e3de;
`

const mapOptions = {
  mapId: "4cc7211559454025"
}

const GoogleMap = ({children, ...props}) => {
  return (
    <Wrapper>
      <GooglMapReact
        // mapId="4cc7211559454025"
        bootstrapURLKeys={{
          key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        }}
        options={mapOptions}
        {...props}
      >
        {children}
      </GooglMapReact>
    </Wrapper>
  )
}

GoogleMap.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.arrayOf(PropTypes.node),
  ]),
};

export default GoogleMap