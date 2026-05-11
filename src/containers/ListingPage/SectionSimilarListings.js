import React from 'react';

import { FormattedMessage } from '../../util/reactIntl';

import { Heading, ListingCard } from '../../components';

import css from './SectionSimilarListings.module.css';

const RENDER_SIZES = ['(max-width: 767px) 50vw', '(max-width: 1023px) 33vw', '25vw'].join(', ');

/**
 * Section that renders similar listings from the same author in the same category.
 * Displays a 4-column grid (2 on mobile, 3 at medium, 4 at large).
 *
 * @component
 * @param {Object} props
 * @param {Array} props.listings - Resolved listing entities
 * @param {string} props.authorDisplayName - Display name of the listing author
 * @returns {JSX.Element|null}
 */
const SectionSimilarListings = props => {
  const { listings = [], authorDisplayName } = props;

  if (!listings.length) {
    return null;
  }

  return (
    <section className={css.root}>
      <Heading as="h2" rootClassName={css.heading}>
        <FormattedMessage id="SectionSimilarListings.title" values={{ authorDisplayName }} />
      </Heading>
      <div className={css.grid}>
        {listings.map(l => (
          <div key={l.id.uuid} className={css.gridItem}>
            <ListingCard listing={l} renderSizes={RENDER_SIZES} showAuthorInfo={false} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionSimilarListings;
