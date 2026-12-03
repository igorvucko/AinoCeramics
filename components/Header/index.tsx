            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group flex w-6 flex-col gap-1.5 md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className={`block h-px w-full transition-colors ${bar}`} />
              <span className={`block h-px w-full transition-colors ${bar}`} />
              <span className={`block h-px w-full transition-colors ${bar}`} />
            </button>