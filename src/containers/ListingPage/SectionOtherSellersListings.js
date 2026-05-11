import React from 'react';

import { FormattedMessage } from '../../util/reactIntl';

import { Heading, ListingCard } from '../../components';

import css from './SectionOtherSellersListings.module.css';

const RENDER_SIZES = ['(max-width: 767px) 50vw', '(max-width: 1023px) 33vw', '25vw'].join(', ');

/**
 * Section that renders similar listings from other sellers in the same category.
 * Listings from the current author are filtered out at render time.
 * Displays a 4-column grid (2 on mobile, 3 at medium, 4 at large).
 *
 * @component
 * @param {Object} props
 * @param {Array} props.listings - Resolved listing entities (may include current author's listings)
 * @param {string} props.currentAuthorId - UUID of the current listing's author, used to filter them out
 * @returns {JSX.Element|null}
 */
const SectionOtherSellersListings = props => {
  const { listings = [], currentAuthorId } = props;

  const otherListings = currentAuthorId
    ? listings.filter(
        l => l?.author?.id?.uuid !== currentAuthorId
      )
    : listings;

  if (!otherListings.length) {
    return null;
  }

  return (
    <section className={css.root}>
      <Heading as="h2" rootClassName={css.heading}>
        <FormattedMessage id="SectionOtherSellersListings.title" />
      </Heading>
      <div className={css.grid}>
        {otherListings.map(l => (
          <div key={l.id.uuid} className={css.gridItem}>
            <ListingCard listing={l} renderSizes={RENDER_SIZES} showAuthorInfo />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionOtherSellersListings;
