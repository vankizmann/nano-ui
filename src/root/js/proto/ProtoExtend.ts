type Constructor = new (...args : any[]) => any;

const PROTO_ROOTS = [
    Object.prototype, Function.prototype,
];

/**
 * The prototype chain of a value, root first, without Object and Function.
 */
export const protoChain = (value : any) : any[] => {

    const chain = [];

    while ( value != null && ! PROTO_ROOTS.includes(value) ) {
        chain.unshift(value), value = Object.getPrototypeOf(value);
    }

    return chain;
};

/**
 * The descriptor of a key on the target or the first prototype that has it.
 */
export const protoLookup = (target : any, key : any) : any => {

    let desc = null;

    while ( desc == null && target != null ) {
        desc = Object.getOwnPropertyDescriptor(target, key), target = Object.getPrototypeOf(target);
    }

    return desc;
};

/**
 * Defines the own keys of source on target. A getter and a setter of one key
 * that come from different classes are joined, so neither half is lost.
 */
export const protoMerge = (target : any, source : any, exclude : any[] = []) : void => {

    for ( const key of Reflect.ownKeys(source) ) {

        if ( exclude.includes(key) ) {
            continue;
        }

        const [desc, prev] = [
            Object.getOwnPropertyDescriptor(source, key), protoLookup(target, key),
        ];

        if ( prev && (desc.get || desc.set) && (prev.get || prev.set) ) {
            desc.get = desc.get ?? prev.get;
            desc.set = desc.set ?? prev.set;
        }

        Object.defineProperty(target, key, desc);
    }
};

/**
 * Combines classes into one. The result extends the first class, so its
 * constructor, fields and instanceof stay real, and the classes passed in are
 * never changed. The members of every later class, with those of its parents,
 * are copied onto the result, later classes winning on the same name.
 *
 * A later class is constructed on an object of its own, whose fields are then
 * copied over. Its constructor and arrow fields therefore see that object, not
 * the instance, so a later class must not keep `this` in them.
 */
export const ProtoExtend : any = (values : Constructor[]) : Constructor => {

    const [First, ...others] = values;

    const Combined : any = class extends First
    {
        constructor(...args : any[])
        {
            super(...args);

            for ( const value of others ) {
                Object.defineProperties(this, Object.getOwnPropertyDescriptors(new value(...args)));
            }
        }
    };

    for ( const value of others ) {

        for ( const proto of protoChain(value.prototype) ) {
            protoMerge(Combined.prototype, proto, ['constructor']);
        }

        for ( const ctor of protoChain(value) ) {
            protoMerge(Combined, ctor, ['length', 'name', 'prototype']);
        }
    }

    return Combined;
};

export default ProtoExtend;