'use client';

import { useEffect, useState } from 'react';
import Button from './Button';
import { useRouter } from 'next/navigation';
import EditCartModal from './EditCartModal';
import { useTranslation } from '@/app/i18n/client';

export default function Cart({ isOpen, onClose, cartItems, setCartItems }) {
  const { t } = useTranslation();
  const router = useRouter();
  const [editingItem, setEditingItem] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  // Fetch menu items to get full item data
  useEffect(() => {
    async function fetchMenuItems() {
      try {
        const response = await fetch('/api/square-items');
        if (response.ok) {
          const data = await response.json();
          setMenuItems(data.items || []);
        }
      } catch (error) {
        console.error('Failed to load menu items:', error);
      }
    }
    fetchMenuItems();
  }, []);

  // ✅ Used for saving updated items (from modal or inline)
  const updateCartItem = (cartId, updatedData) => {
    const updatedItems = cartItems.map(item =>
      item.cartId === cartId ? { ...item, ...updatedData } : item
    );
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    setCartItems(updatedItems);
    // Dispatch event to update other components
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // ✅ Remove item
  const removeItem = (cartId, sizeName) => {
    const updated = cartItems.filter(
      item =>
        !(
          item.cartId === cartId &&
          item.size.name === sizeName 
        )
    );
    localStorage.setItem('cart', JSON.stringify(updated));
    setCartItems(updated);
    // Dispatch event to update other components
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const calculateSubtotal = () =>
    cartItems
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);

  useEffect(() => {
    const handleClickOutside = e => {
      if (isOpen && e.target.id === 'cart-overlay') {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Get full item data from menu items
  const getFullItemData = (itemId) => {
    return menuItems.find(menuItem => menuItem.id === itemId);
  };

  return (
    <>
      {isOpen && (
        <div
          id="cart-overlay"
          aria-hidden="true"
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      <aside
        aria-label="Your cart"
        className={`fixed top-0 right-0 h-full w-full md:w-96 bg-[#88AD89] text-white z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        <div className="flex justify-between items-center p-4 border-b border-[#A8D5BA]">
          <h2 className="text-2xl font-semibold">{t('cart.title')}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="text-3xl font-bold hover:text-[#A8D5BA]"
          >
            X
          </button>
        </div>

        <div className="flex-grow overflow-y-auto py-4 px-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <p>{t('cart.empty')}</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div
                key={item.cartId}
                className="flex items-start mb-6 pb-6 border-b border-[#A8D5BA] last:border-0"
              >
                {/* Item Image */}
                {/* {item.img && (
                  <div className="h-16 w-16 rounded-full overflow-hidden mr-4 bg-primary flex-shrink-0">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )} */}

                {/* Item Details */}
                <div className="flex-grow space-y-1">
                  <h3 className="text-xl font-medium">{item.name}</h3>

                  <details className="group text-sm">
                    <summary className="cursor-pointer font-medium list-none flex items-center gap-1 [&::-webkit-details-marker]:hidden">
                      Details
                      <svg className="w-4 h-4 transition-transform duration-300 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="mt-2 flex flex-col gap-1">
                      <div>
                        <strong>Size:</strong> {item.size.name}
                      </div>

                      {item.modifiers?.length > 0 && (
                        <div className="flex flex-col gap-1">
                          {item.modifiers
                            .filter(mod => mod.modifierListName)
                            .map(mod => (
                              <div key={mod.id}>
                                <strong>{mod.modifierListName}:</strong> {mod.name}
                              </div>
                            ))}

                          {item.modifiers.some(mod => !mod.modifierListName) && (
                            <>
                              <div>
                                <strong>Add On(s):</strong>
                              </div>
                              {item.modifiers
                                .filter(mod => !mod.modifierListName)
                                .map(mod => (
                                  <div key={mod.id}>{mod.name}</div>
                                ))}
                            </>
                          )}
                        </div>
                      )}
                      {item.specialInstructions && 
                        <div>
                          <strong>Notes:</strong> {item.specialInstructions}
                        </div>
                      }
                    </div>
                  </details>

                  <button
                    onClick={() => setEditingItem(item)}
                    className="text-sm text-white hover:underline mr-2"
                  >
                    {t('cart.customize')}
                  </button>
                  <button
                    onClick={() =>
                      removeItem(item.cartId, item.size.name)
                    }
                    className="text-sm text-white hover:underline"
                  >
                    {t('cart.remove')}
                  </button>
                </div>

                {/* Price */}
                <div className="ml-4">
                  <p className="text-lg">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal for editing */}
        {editingItem && getFullItemData(editingItem.id) && (
          <EditCartModal
            item={getFullItemData(editingItem.id)}
            editing={true}
            existingCartItem={editingItem}
            onClose={() => setEditingItem(null)}
            onSave={(updatedItem) => {
              updateCartItem(editingItem.cartId, updatedItem);
              setEditingItem(null);
            }}
          />
        )}

        {/* Subtotal + Checkout */}
        <div className="border-t border-[#A8D5BA] p-4 bg-[#88AD89]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">{t('cart.subtotal')}:</h3>
            <p className="text-xl font-semibold">${calculateSubtotal()}</p>
          </div>
          <Button
            width="w-full"
            text={t('cart.checkout')}
            color="bg-white text-black"
            disabled={cartItems.length === 0}
            onClick={() => {
              if (cartItems.length === 0) return;
              onClose();
              router.push('/checkout');
            }}
          />
        </div>
      </aside>
    </>
  );
}